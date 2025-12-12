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
						dataTitle="Professional Disaster Recovery Services"
						dataAddClass="blocktitle__topNone"
					/>
					<div className={`${styles.custom__width}`}>
						<strong className="base__color">
							Rescue Restoration serves Slidell, LA and surrounding areas with professional, reliable disaster recovery and restoration solutions for residential and commercial clients.
						</strong>
						<p>
							We provide comprehensive restoration services for fire, water, and mold damage. Our certified technicians offer emergency assistance, home damage restoration, and cleanup services. We work directly with insurance companies to make the process seamless for you. With 24-hour emergency service, we&apos;re always available when disaster strikes. Contact us today for a free estimate.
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