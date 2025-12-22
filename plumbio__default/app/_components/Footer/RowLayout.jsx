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
					alt='Water Damage Repairs and Restoration Pros - Doylestown'
				/>
			</a>
			<p>
				Family-owned and operated water damage restoration services serving Doylestown and Bucks County, PA. We provide professional residential and commercial restoration with 24-hour emergency service for water damage, fire damage, and mold remediation.
			</p>
			<SocialsFooter />
		</div>
	</>
);
export default LayoutHolder;


