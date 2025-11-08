import styles from './Telephone.module.css'
export default function Telephone(){
	return (
		<div className={`${styles.tel__holder} whitespace-nowrap relative`}>
			<span className={`${styles.tel__text} md-max:hidden`}>Need Help Now? Call Us!</span>
			<a href="tel:3602182885" className={`${styles.tel__tel} flex`} title='Call me (360) 218-2885' aria-label={`Call me (360) 218-2885`}>
				<i className={`${styles.tel__icon} icon-25453 relative inline-block`}></i>
				(360) 218-2885
			</a>
		</div>
	);
}