import styles from './RowCopyright.module.css'
const CopyrightHolder = (now) => (
	<>
		<div className={`${styles.footerCopyright} flex flex-wrap justify-center content-center items-center`}>&copy; {new Date().getFullYear()} Pilot Plumbing and Drain. All Rights Reserved. | OR CCB 206927 | WA PILOTPD792P8</div>
	</>
);
export default CopyrightHolder;