//Style
import styles from "../../_components/ServicesSubPages/ServicesSubPages.module.css"
//Import Sections
import PageTitle from "../../_components/Common/PageTitle";
import SectionTitle from '../../_components/Common/SectionTitle';
import LogoPartners from '../../_components/Common/LogoPartners';
//Import Layout
import Image from 'next/legacy/image';
import PromoLayout from '../../_components/ServicesSubPages/PromoLayout';
//Import Aside
import PromoAside from '../../_components/ServicesSubPages/PromoAside';
import BoxListAside from '../../_components/ServicesSubPages/BoxListAside';
import FormAside from '../../_components/ServicesSubPages/FormAside';
import ServicesListAside from '../../_components/ServicesSubPages/ServicesListAside';
//Import Data
import {ReasonsListData} from "../../_components/Services/AsideReasonsListData";
import {EmergencyListData} from "../../_components/ServicesEmergency/EmergencyListData";
//Page Layout
export default function ServicesEmergency() {
  return (
    <>
        <PageTitle dataTitle="Emergency Response" />
        <main id="tt-pageContent" className="overflow-hidden">
		<div className="section__indent">
			<div className="container container__fluid-xl">
        			<div className="md:flex md:gap-[30px] lg:gap-[60px]">
					<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
						<SectionTitle
							dataSubtitle="emergency response"
							dataTitle="24-Hour Emergency Disaster Recovery Services"
							dataMaxWidth="630px"
						/>
							<div className="leading-none">
								<Image
									src="/images/services/services_img02.jpg"
									width={735}
									height={511}
									quality={0}
									loading={`eager`}
									alt='emergency services'
								/>
							</div>
						<p className={`${styles.indent__top2}`}>
						Disaster can strike at any time - day or night, weekdays or weekends. When fire, water, or storm damage occurs, immediate action is crucial to prevent further damage and minimize costs. Our emergency response team is available 24/7 to provide rapid assessment and immediate mitigation services. We understand that every minute counts, which is why we respond quickly to emergency calls and begin the restoration process immediately.
						</p>
						<h4 className="ttsubtitle ttsubtitle__top">Rapid Emergency Response</h4>
						<p>When disaster strikes, our certified technicians arrive quickly to assess the situation and begin immediate mitigation. We provide rapid damage assessment to determine the extent of the damage and develop a comprehensive restoration plan. Our goal is to prevent further damage and begin the restoration process as quickly as possible.</p>
						<h4 className="ttsubtitle ttsubtitle__top">Immediate Mitigation Services</h4>
						<p>Immediate mitigation is essential to prevent secondary damage. Whether it&apos;s water extraction after a flood, board-up services after a fire, or tarping after storm damage, we take immediate action to secure your property and prevent further damage. Our team has the equipment and expertise to handle any emergency situation.</p>
						<h4 className="ttsubtitle ttsubtitle__top">Insurance Coordination</h4>
						<p>
							Dealing with insurance after a disaster can be overwhelming. We work directly with insurance companies to streamline the claims process. Our team provides detailed documentation, estimates, and works with adjusters to ensure your claim is processed quickly and fairly.
						</p>
						<p className="indent__top">
							We understand insurance requirements and provide all necessary documentation to support your claim. Our direct billing with insurance companies makes the process seamless for you, so you can focus on getting your life back to normal.
						</p>
						<h4 className="ttsubtitle ttsubtitle__top">24/7 Availability</h4>
						<p>
							Disasters don&apos;t wait for business hours. That&apos;s why our emergency response team is available 24 hours a day, 7 days a week, including holidays. When you call, we respond quickly to assess the situation and begin mitigation immediately. Our rapid response helps minimize damage and reduces restoration costs.
						</p>
						<h4 className="ttsubtitle ttsubtitle__top">Comprehensive Disaster Recovery</h4>
						<p>
						From initial emergency response to final restoration, we handle every aspect of disaster recovery. Our services include emergency water removal, fire damage cleanup, storm damage repair, mold prevention, and complete property restoration. We work with you and your insurance company to restore your property to its pre-disaster condition.
						</p>
						<PromoLayout
							dataText="Contact us immediately for emergency disaster recovery services. We're available 24/7 and respond quickly to minimize damage!"
							dataScrImg="../images/services/promo01-img01.png"
							dataScrImg2="../images/services/promo01-img01.webp"
						/>
						</div>
					<div className={`${styles.aside__wrapper} lg:basis-1/3 md:basis-5/12 md-max:mt-[40px] sm-max:mt-[35px] no-resize-text`}>
						<div>
							<div className={`ttsubtitle`}>
								Emergency Services
							</div>
							<div className={`${styles.aside__content}`}>
								<ServicesListAside dataList={EmergencyListData} />
							</div>
						</div>
						<div>
							<div className={`ttsubtitle`}>
								Ask Question
							</div>
							<div className={`${styles.aside__content}`}>
								<FormAside />
							</div>
						</div>
						<PromoAside
							dataTitle="Emergency Response Available!"
							dataText="Get a Free, No-Obligation Estimate Today"
							dataTelefon="(985) 718-5243"
						 />
							<BoxListAside
								dataTitle={"6 Different Reasons \n You Should Hire Us"}
								dataList={ReasonsListData}
							 />
						</div>
					</div>
				</div>
			</div>
			<div className="section__inner bg-no-repeat bg-center lazyload" data-bg="../images/extra-bg01.png">
				<div className="container container__fluid-xl no-resize-text">
					<SectionTitle
						dataSubtitle="we work with"
						dataTitle="Our Partners"
					/>
					<LogoPartners
						wrapperClass="grid sm-max:grid-cols-2 lg-max:grid-cols-3 lg:grid-cols-4 lg:gap-[30px] only-lg:gap-[20px]  only-md:gap-[20px] sm-max:gap-[15px] lg:mr-[40px] items-start"
					/>
				</div>
			</div>
        </main>
    </>
  )
}

