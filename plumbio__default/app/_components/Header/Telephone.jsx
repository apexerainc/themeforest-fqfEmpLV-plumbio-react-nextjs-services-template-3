import styles from './Telephone.module.css'
export default function Telephone(){
	return (
		<div className={`${styles.tel__holder} whitespace-nowrap relative`}>
			<span className={`${styles.tel__text} md-max:hidden`}>Need Help Now? Call Us!</span>
			<a href="tel:9857185243" className={`${styles.tel__tel} flex`} title='Call me (985) 718-5243' aria-label={`Call me (985) 718-5243`}>
				<i className={`${styles.tel__icon} icon-25453 relative inline-block`}></i>
				(985) 718-5243
			</a>
		</div>
	);
}