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

const jamisonServices = [
	{
		id: 1,
		title: 'Emergency Water Extraction:',
		text: 'Immediate 24/7 emergency water removal using industrial-grade extraction equipment to quickly eliminate standing water.',
	},
	{
		id: 2,
		title: 'Professional Structural Drying:',
		text: 'Complete structural drying services with commercial dehumidifiers and air movers to thoroughly eliminate moisture.',
	},
	{
		id: 3,
		title: 'Flood Damage Cleanup:',
		text: 'Comprehensive flood damage restoration including water removal, sanitization, and complete property restoration.',
	},
	{
		id: 4,
		title: 'Advanced Moisture Detection:',
		text: 'Thermal imaging cameras and moisture meters to identify all water damage including hidden moisture pockets.',
	},
	{
		id: 5,
		title: 'Mold Prevention Services:',
		text: 'Antimicrobial treatments and mold prevention protocols to protect your property from dangerous mold growth.',
	},
	{
		id: 6,
		title: 'Insurance Claims Assistance:',
		text: 'Complete insurance documentation and claims support with direct billing to insurance companies.',
	},
	{
		id: 7,
		title: 'Complete Reconstruction:',
		text: 'Full property reconstruction including drywall, flooring, painting, and all finishing work to restore your property.',
	},
];

export default function JamisonServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in Jamison, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="jamison, pa"
									dataTitle="Professional Water Damage Restoration Services for Jamison and Warrington Township"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in Jamison'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									Jamison homeowners and businesses need reliable water damage restoration services when emergencies strike. Our IICRC-certified water damage restoration team provides comprehensive 24/7 emergency response throughout Jamison and Warrington Township (18929). Whether you&apos;re dealing with burst pipes, basement flooding, storm damage, or sewage backups, we deliver expert water extraction, structural drying, and complete property restoration to protect your valuable investment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Water Damage Challenges in Jamison</h4>
								<p>
									Jamison&apos;s location in Warrington Township presents specific water damage vulnerabilities. The area&apos;s mix of established residential neighborhoods and newer developments means properties face varied water damage risks. Many homes feature finished basements, making water damage particularly costly and disruptive. Jamison&apos;s topography and drainage patterns mean heavy rainfall can quickly overwhelm sump pumps and foundation drainage systems, leading to basement flooding and water intrusion issues.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Water Damage Causes in Jamison</h4>
								<p>
									Jamison property owners frequently encounter water damage from multiple sources. Basement flooding during spring storms and heavy summer rainfall is common when sump pumps fail or drainage systems become overwhelmed. Frozen pipe bursts during harsh Pennsylvania winters cause catastrophic damage in homes with inadequate insulation or pipes in exterior walls. Water heater failures in basement mechanical rooms can release 40-50 gallons of water within minutes. Storm damage including roof leaks, siding failures, and compromised windows allows water intrusion. Washing machine supply line ruptures, dishwasher leaks, and HVAC condensate line backups also contribute to water damage incidents throughout Jamison.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Comprehensive Water Damage Restoration Services</h4>
								<p>
									We provide complete water damage restoration solutions for Jamison properties:
								</p>
								<ListWithTitle
									dataLayout={jamisonServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">Our Professional Restoration Process</h4>
								<p>
									Our systematic restoration approach ensures thorough, efficient results. We provide immediate emergency response, typically arriving at your Jamison property within 60 minutes of your call with all necessary equipment. Our certified technicians conduct comprehensive damage assessment using moisture meters, infrared thermal imaging cameras, and hygrometers to identify all affected areas including hidden moisture. We extract standing water immediately using powerful truck-mounted and portable extraction systems. Strategic placement of commercial-grade dehumidifiers and high-velocity air movers creates optimal drying conditions. We continuously monitor moisture levels throughout the drying process, making adjustments as needed. We apply EPA-registered antimicrobial treatments to prevent mold growth on salvageable materials. Our experienced reconstruction team completes all necessary repairs including drywall replacement, flooring installation, painting, and finishing work to return your property to pre-damage condition.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">24/7 Emergency Response in Jamison</h4>
								<p>
									Water damage emergencies don&apos;t wait for convenient timing, and neither do we. Our emergency response team operates 24 hours a day, 7 days a week, 365 days a year including all holidays. When you call our emergency hotline, you&apos;ll speak directly with our dispatch coordinator who will immediately mobilize our restoration technicians to your Jamison location with all necessary water extraction and structural drying equipment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Service Coverage: Jamison and Surrounding Communities</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Jamison (18929)</a></li>
											<li><a href="#">Warrington Township</a></li>
											<li><a href="#">Warminster</a></li>
											<li><a href="#">Furlong</a></li>
											<li><a href="#">Doylestown</a></li>
											<li><a href="#">Chalfont</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Ivyland</a></li>
											<li><a href="#">Richboro</a></li>
											<li><a href="#">Hatboro</a></li>
											<li><a href="#">Horsham</a></li>
											<li><a href="#">Northampton</a></li>
											<li><a href="#">All of Central Bucks</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why Jamison Property Owners Choose Our Services</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified water damage restoration specialists with extensive training</li>
									<li>24/7/365 emergency response with rapid arrival times throughout Jamison</li>
									<li>Advanced water extraction technology including truck-mounted systems</li>
									<li>State-of-the-art moisture detection equipment including thermal imaging</li>
									<li>Commercial-grade dehumidification and air movement equipment</li>
									<li>Direct insurance billing and comprehensive claims documentation support</li>
									<li>Detailed photographic documentation and moisture mapping for insurance claims</li>
									<li>Complete reconstruction services from demolition through final finishes</li>
									<li>Experience with all construction types from older homes to new construction</li>
									<li>Local family-owned company with deep Bucks County expertise</li>
									<li>Transparent pricing with detailed written estimates</li>
									<li>Exceptional customer service and communication throughout restoration</li>
								</ul>

								<p className="indent__top">
									When water damage affects your Jamison property, immediate professional response is essential to minimize damage, prevent mold growth, and reduce restoration costs. Contact our 24/7 emergency hotline for rapid water extraction, expert structural drying, and complete restoration services throughout Jamison and Warrington Township.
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
