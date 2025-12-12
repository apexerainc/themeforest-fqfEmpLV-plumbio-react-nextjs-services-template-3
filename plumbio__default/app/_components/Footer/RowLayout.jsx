import Image from 'next/image'
import styles from './RowLayout.module.css'
import SocialsFooter from "../Footer/SocialsFooter"
const LayoutHolder = () => (
	<>
		<div className={`${styles.rowLayout} f-logo-layout text-center no-resize-text`}>
			<a href="index.html" className={`${styles.fLogo} inline-flex`}>
			<Image
				src='/images/f-logo.png'
				width={146}
				height={102}
				quality={0}
				alt='Rescue Restoration'
			/>
		</a>
		<p>
			Professional restoration services in Slidell, LA. Fire, water, and mold damage restoration. Emergency assistance, home damage restoration, and cleanup services. We work with insurance companies and provide free estimates.
		</p>
			<SocialsFooter />
		</div>
	</>
);
export default LayoutHolder;


