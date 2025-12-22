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
import imageLayout from '../../../public/images/services/services_img02.jpg';
//Page Layout
export default function ServicesEmergency() {
  return (
    <>
        <PageTitle dataTitle="Emergency Services" />
        <main id="tt-pageContent" className="overflow-hidden">
			<div className="section__indent">
				<div className="container container__fluid-xl">
        			<div className="md:flex md:gap-[30px] lg:gap-[60px]">
						<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
							<SectionTitle
								dataSubtitle="emergency services"
								dataTitle="Our 24-Hour Emergency Water Damage Services"
								dataMaxWidth="630px"
							/>
							<div className="leading-none">
								<Image
									src={imageLayout}
									width={735}
									height={511}
									quality={0}
									loading={`eager`}
									alt='emergency services'
								/>
							</div>
							<p className={`${styles.indent__top2}`}>
							A water damage emergency can happen with little or no warning. Whether it occurs during business hours, in the middle of the night, or over the weekend, immediate response is necessary to avoid a costly disaster. Our team of experienced and professional restoration specialists are available to provide emergency services to your property anytime, day or night.
							</p>
							<h4 className="ttsubtitle ttsubtitle__top">Emergency Water Extraction</h4>
							<p>No one wants standing water in their property! When water damage suddenly occurs, it&apos;s no surprise that most people want immediate water extraction as soon as possible! Our 24/7 service is ready to handle your water emergency. If you notice water pooling in your property, wet carpets, or ceiling water damage, you may need immediate emergency water extraction and drying services.</p>
							<h4 className="ttsubtitle ttsubtitle__top">Sewage Backup Cleanup</h4>
							<p>With over 25 years of knowledge we understand what it takes to safely cleanup sewage backups and we&apos;re here to help. From major sewage emergencies affecting your whole property to minor backup issues, we have the equipment and expertise to clean and sanitize your property in a fast and efficient manner, limiting the damage and health risks. Whether you&apos;re a residential home or a large commercial facility, we have the expertise and equipment needed for safe sewage cleanup.</p>
							<h4 className="ttsubtitle ttsubtitle__top">Burst Pipe Water Damage</h4>
							<p>
								If a pipe has burst and water is flooding your property, immediate action is required. Burst pipes can cause extensive water damage in a very short time, affecting floors, walls, ceilings, and personal belongings.
							</p>
							<p className="indent__top">
								We have the equipment required to quickly extract water and begin the drying process. We have powerful extraction equipment and industrial dehumidifiers that will remove water and moisture in a fast and efficient manner, which will save time and minimize damage. Our rapid response team is available 24/7 to handle burst pipe emergencies.
							</p>
							<h4 className="ttsubtitle ttsubtitle__top">Storm and Flood Damage</h4>
							<p>
								If you&apos;re dealing with storm or flood damage to your home or business, call us immediately. We are experienced in all types of flood restoration including basement flooding, storm water intrusion, and natural disaster recovery. Regardless of the extent of the flooding or the condition of the property, we can help.
							</p>
							<h4 className="ttsubtitle ttsubtitle__top">Ceiling and Wall Water Damage</h4>
							<p>
							Whether you have ceiling leaks, wall water damage, or moisture intrusion from any source, we provide a reliable complete restoration service for all your water damage needs. Our specialists can assess, extract, dry, and restore your property to pre-damage condition.
							</p>
							<h4 className="ttsubtitle ttsubtitle__top">Why Immediate Response Matters</h4>
							<p>
								The first 24-48 hours after water damage occurs are critical. During this time, water spreads quickly through your property, being absorbed by building materials, furnishings, and personal belongings. Porous materials like drywall, insulation, and carpeting can become permanently damaged if not dried quickly. Secondary damage from mold growth can begin within 24-48 hours in the right conditions. The longer water sits, the more expensive and extensive the restoration becomes.
							</p>
							<h4 className="ttsubtitle ttsubtitle__top">Our Emergency Response Protocol</h4>
							<p>
								When you call our emergency line, our process begins immediately. You&apos;ll speak with a live person who will gather essential information about your situation. We dispatch our nearest available crew to your location with all necessary equipment. Upon arrival, our technicians conduct a rapid assessment to determine the extent of damage and begin immediate mitigation. We start water extraction right away, even while completing our full assessment. Throughout the process, we communicate with you about what we&apos;re finding and what steps we&apos;re taking.
							</p>
							<h4 className="ttsubtitle ttsubtitle__top">Emergency Services Coverage Area</h4>
							<p>
								Our emergency response teams serve the entire Bucks County region, including Doylestown, New Britain, Chalfont, Buckingham, and surrounding communities. We maintain multiple rapid response teams so we can provide fast service even during major weather events when water damage emergencies are most common. Our goal is to arrive at your property within 60 minutes of your call, day or night, weekdays, weekends, and holidays.
							</p>
							<PromoLayout
								dataText="Request a bid for your next emergency water damage restoration from our professional, experienced restoration company today!"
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
								dataTitle="Book Emergency Service Now!"
								dataText="Get a Free, No-Obligation Quote Today"
								dataTelefon="609-931-5050"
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

