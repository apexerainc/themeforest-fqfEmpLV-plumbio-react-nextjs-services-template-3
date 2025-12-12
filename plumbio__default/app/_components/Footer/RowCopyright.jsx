import styles from './RowCopyright.module.css'
const CopyrightHolder = (now) => (
	<>
		<div className={`${styles.footerCopyright} flex flex-wrap justify-center content-center items-center`}>&copy; {new Date().getFullYear()} Rescue Restoration. All Rights Reserved. | 1000 Caruso Blvd #425C, Slidell, LA 70461</div>
	</>
);
export default CopyrightHolder;