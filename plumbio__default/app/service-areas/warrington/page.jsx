//Import Sections
import PageTitle from "../../_components/Common/PageTitle";
import SectionTitle from '../../_components/Common/SectionTitle';
import ListWithTitle from '../../_components/Common/ListWithTitle';
import LogoPartners from '../../_components/Common/LogoPartners';
//Import Layout
import Image from 'next/legacy/image';
import PromoAside from '../../_components/ServicesSubPages/PromoAside';
import BoxListAside from '../../_components/ServicesSubPages/BoxListAside';
import FormAside from '../../_components/ServicesSubPages/FormAside';
//Import Data
import {ReasonsListData} from "../../_components/Services/AsideReasonsListData";
import styles from "../../_components/ServicesSubPages/ServicesSubPages.module.css";
import imageLayout from '../../../public/images/services/services_img01.jpg';

const warringtonServices = [
	{
		id: 1,
		title: 'Emergency Water Removal:',
		text: '24/7 emergency water extraction using truck-mounted and portable equipment to rapidly remove standing water from any area of your property.',
	},
	{
		id: 2,
		title: 'Structural Drying Services:',
		text: 'Professional structural drying with commercial-grade dehumidifiers and air movers to eliminate moisture from building materials.',
	},
	{
		id: 3,
		title: 'Basement Flood Cleanup:',
		text: 'Complete basement flood restoration including water removal, drying, sanitization, and reconstruction services.',
	},
	{
		id: 4,
		title: 'Moisture Detection:',
		text: 'Advanced moisture detection using thermal imaging cameras and moisture meters to identify all water damage.',
	},
	{
		id: 5,
		title: 'Mold Prevention:',
		text: 'Antimicrobial treatments and mold prevention protocols to protect your property from dangerous mold growth.',
	},
	{
		id: 6,
		title: 'Insurance Assistance:',
		text: 'Complete insurance documentation and claims support with direct billing available.',
	},
	{
		id: 7,
		title: 'Full Reconstruction:',
		text: 'Complete property reconstruction including drywall, flooring, painting, and all finishing work.',
	},
];

export default function WarringtonServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in Warrington, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="warrington, pa"
									dataTitle="Expert Water Damage Restoration Services for Warrington Township"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in Warrington'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									Warrington Township homeowners and businesses deserve reliable water damage restoration services when emergencies occur. Our IICRC-certified water damage restoration specialists provide comprehensive 24/7 emergency response throughout Warrington Township (18976) and surrounding Central Bucks County communities. Whether you&apos;re facing burst pipes, basement flooding, storm damage, or sewage backups, our experienced team delivers rapid water extraction, thorough structural drying, and complete property restoration.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Warrington&apos;s Water Damage Risks</h4>
								<p>
									Warrington Township&apos;s growing residential and commercial development, combined with its varied topography, creates unique water damage challenges. The township&apos;s mix of established neighborhoods with older homes and newer residential developments means properties face different water damage vulnerabilities. Many homes feature finished basements, making water damage particularly costly and disruptive. Warrington&apos;s location and drainage patterns mean heavy rainfall can quickly overwhelm sump pumps and foundation drainage systems.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Water Damage Causes in Warrington</h4>
								<p>
									Warrington property owners frequently experience water damage from various sources. Basement flooding during spring storms and heavy summer rainfall is common when sump pumps fail or become overwhelmed. Frozen pipe bursts during harsh Pennsylvania winters cause significant damage in homes with inadequate insulation. Water heater failures, washing machine supply line ruptures, and HVAC issues are frequent culprits. Storm damage including roof leaks and compromised windows allows water intrusion that can damage insulation, drywall, and structural components.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Complete Water Damage Restoration Services</h4>
								<p>
									We provide comprehensive water damage restoration solutions for Warrington properties:
								</p>
								<ListWithTitle
									dataLayout={warringtonServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">Our Restoration Process</h4>
								<p>
									Our proven restoration process begins with immediate emergency response. We dispatch our crew to your Warrington property within 60 minutes, fully equipped with water extraction equipment and moisture detection tools. We conduct a thorough assessment using moisture meters and thermal imaging to identify all affected areas. Water extraction begins immediately, followed by strategic placement of commercial dehumidifiers and air movers. We continuously monitor moisture levels throughout the drying process and apply antimicrobial treatments to prevent mold growth. Our reconstruction team completes all necessary repairs to restore your property completely.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">24/7 Emergency Response</h4>
								<p>
									Water damage requires immediate attention. Our emergency response team operates 24/7/365. When you call, you&apos;ll speak directly with our dispatch coordinator who will immediately mobilize our technicians to your Warrington location with all necessary equipment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Service Coverage: Warrington and Surrounding Areas</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Warrington Township (18976)</a></li>
											<li><a href="#">Warminster</a></li>
											<li><a href="#">Jamison</a></li>
											<li><a href="#">Doylestown</a></li>
											<li><a href="#">Chalfont</a></li>
											<li><a href="#">Hatboro</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Horsham</a></li>
											<li><a href="#">Ivyland</a></li>
											<li><a href="#">Warwick</a></li>
											<li><a href="#">Northampton</a></li>
											<li><a href="#">Richboro</a></li>
											<li><a href="#">All of Central Bucks</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why Choose Our Warrington Services</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified water damage restoration technicians</li>
									<li>24/7 emergency response with rapid arrival times</li>
									<li>Advanced water extraction and structural drying equipment</li>
									<li>Thermal imaging and moisture detection technology</li>
									<li>Direct insurance billing and comprehensive claims support</li>
									<li>Complete documentation with photos and moisture readings</li>
									<li>Full reconstruction services from start to finish</li>
									<li>Local family-owned company with Bucks County expertise</li>
								</ul>

								<p className="indent__top">
									When water damage strikes your Warrington property, immediate professional action is critical. Contact our 24/7 emergency hotline for rapid water extraction, expert structural drying, and complete restoration services throughout Warrington Township and Central Bucks County.
								</p>
							</div>

							<div className={`${styles.aside__wrapper} lg:basis-1/3 md:basis-5/12 md-max:mt-[40px] sm-max:mt-[35px] no-resize-text`}>
								<div>
									<div className={`ttsubtitle`}>
										Request Emergency Service
									</div>
									<div className={`${styles.aside__content}`}>
										<FormAside />
									</div>
								</div>
								<PromoAside
									dataTitle="24/7 Emergency Response!"
									dataText="Call Now for Immediate Service"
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
					<div className="container container__fluid-lg">
						<LogoPartners />
					</div>
				</div>
			</main>
		</>
	)
}
