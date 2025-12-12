"use client";
import { createContext, useEffect, useState} from "react";

export const Context = createContext(null);

function GlobalState({children}){
    // #region agent log
    if (typeof window !== 'undefined') { fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'_context/index.jsx:6',message:'GlobalState render start',data:{hasWindow:typeof window !== 'undefined',hasLocalStorage:typeof localStorage !== 'undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{}); }
    // #endregion
    // localStorage.clear();
    const [cartItems, setCartItems] = useState([]);
    function handleAddToCart(getCurrentItem){
        let copyCartItems = [...cartItems];
        const indexOfCurrentItem = copyCartItems.findIndex(item => item.id === getCurrentItem.id);

        if(indexOfCurrentItem === -1){
            copyCartItems.push(getCurrentItem)
        };

        setCartItems(copyCartItems);
        localStorage.setItem('cartItems', JSON.stringify(copyCartItems));
    }
    function changeQuantityItem(id, quantity){
        let copyCartItems = [...cartItems];
        const newValue = copyCartItems.map((el) => {
            return el.id === id ? {...el, count:quantity} : el
        });
        setCartItems(newValue);
        localStorage.setItem('cartItems', JSON.stringify(newValue));
    };

    function removeFromCart(getCurrentId){
        let copyCartItems = [...cartItems];
        copyCartItems = copyCartItems.filter(item => item.id !== getCurrentId);
        setCartItems(copyCartItems);
        localStorage.setItem('cartItems', JSON.stringify(copyCartItems));
    };

    useEffect(() => {
        // #region agent log
        try {
            const stored = localStorage.getItem("cartItems");
            fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'_context/index.jsx:36',message:'localStorage access in useEffect',data:{hasStored:!!stored,storedLength:stored?.length || 0},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
            setCartItems(JSON.parse(stored) || []);
        } catch (e) {
            fetch('http://127.0.0.1:7242/ingest/864fced6-35ad-42e1-a261-2a5ceacb9f8f',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'_context/index.jsx:36',message:'localStorage error',data:{error:String(e)},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
            setCartItems([]);
        }
        // #endregion
    }, []);

    return <Context.Provider value={{cartItems, handleAddToCart, removeFromCart, changeQuantityItem}}>{children}</Context.Provider>
}

export default GlobalState
