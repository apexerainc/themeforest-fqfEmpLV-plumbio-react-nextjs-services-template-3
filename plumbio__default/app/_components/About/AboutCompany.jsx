import Image from 'next/legacy/image';
import SectionTitle from '../Common/SectionTitle';
import Signature from '../Common/Signature';
import styles from './AboutCompany.module.css';
import imageLayout from '../../../public/images/about_img01.jpg';
import imageLayout2 from '../../../public/images/about_img02.jpg';
const AboutCompany = () => {
	return (
		<div className="section__indent">
			<div className="container container__fluid-lg">
				<div className={`sm:flex xl-max:gap-[30px]  xl:gap-[54px]`}>
					<div className={`sm:basis-1/2 md:basis-5/12 lg:basis-1/2`}>
						<div className="relative">
							<div className={`${styles.img__large} leading-none`}>
								<Image
									src={imageLayout}
									loading={`eager`}
									width={533}
									height={421}
									objectFit="cover"
									quality={0}
									alt="img"
								/>
							</div>
							<div className={`${styles.img__small} relative leading-none`}>
								<Image
									src={imageLayout2}
									loading={`eager`}
									width={284}
									height={205}
									objectFit="cover"
									quality={0}
									alt="img"
								/>
							</div>
						</div>
					</div>
					<div className={`${styles.col__content} sm:basis-1/2 md:basis-1/2 lg:basis-1/2`}>
						<SectionTitle
							dataSubtitle="about company"
							dataTitle="Family-Owned Restoration Services"
							dataAddClass="blocktitle__topNone"
						/>
						<div className={`${styles.custom__width}`}>
							<strong className="base__color">
								Water Damage Repairs and Restoration Pros - Doylestown provides professional, reliable water damage restoration, fire damage restoration, mold remediation, and reconstruction services for residential and commercial clients.
							</strong>
							<p>
								As a family-owned and operated business, we provide quality restoration service with a personal touch. Our 24-hour emergency service ensures we&apos;re always available when you need us most. We deliver exceptional service at competitive prices throughout the Doylestown area.
							</p>
							<div className={styles.signature__indent}>
								<Signature
									dataSrcImg="/images/signature-img01.png"
									dataTitle="CEO & Founder"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
};
export default AboutCompany;