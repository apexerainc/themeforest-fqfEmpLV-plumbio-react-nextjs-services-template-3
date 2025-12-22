import styles from './RowCopyright.module.css'
const CopyrightHolder = (now) => (
	<>
		<div className={`${styles.footerCopyright} flex flex-wrap justify-center content-center items-center`}>&copy; {new Date().getFullYear()} Rapid Water Damage Restoration. All Rights Reserved. | OR CCB 206927 | WA RAPIDWD792R8</div>
	</>
);
export default CopyrightHolder;