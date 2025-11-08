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
					alt='Pilot Plumbing and Drain'
				/>
			</a>
			<p>
				Family-owned and operated plumbing services serving Vancouver, WA to Portland, OR. We provide courteous, professional residential and commercial plumbing with 24-hour emergency service.
			</p>
			<SocialsFooter />
		</div>
	</>
);
export default LayoutHolder;


