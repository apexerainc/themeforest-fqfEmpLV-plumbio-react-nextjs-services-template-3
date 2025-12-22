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

const warminterServices = [
	{
		id: 1,
		title: '24/7 Emergency Water Removal:',
		text: 'Round-the-clock emergency water extraction using industrial equipment to rapidly remove standing water from all areas.',
	},
	{
		id: 2,
		title: 'Advanced Structural Drying:',
		text: 'Professional structural drying services with commercial-grade dehumidifiers and air movers for complete moisture elimination.',
	},
	{
		id: 3,
		title: 'Basement Flood Restoration:',
		text: 'Complete basement flood cleanup including sewage removal, sanitization, and full restoration services.',
	},
	{
		id: 4,
		title: 'Thermal Imaging Detection:',
		text: 'State-of-the-art thermal imaging technology to identify hidden moisture in walls, ceilings, and floors.',
	},
	{
		id: 5,
		title: 'Mold Prevention & Treatment:',
		text: 'Comprehensive antimicrobial treatments and mold prevention protocols to protect your property and health.',
	},
	{
		id: 6,
		title: 'Insurance Claim Support:',
		text: 'Complete insurance documentation and claims assistance with direct billing to insurance companies.',
	},
	{
		id: 7,
		title: 'Full Property Reconstruction:',
		text: 'Complete reconstruction services including drywall, flooring, painting, and all necessary finishing work.',
	},
];

export default function WarminterServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in Warminster, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="warminster, pa"
									dataTitle="Expert Water Damage Restoration Services for Warminster Township"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in Warminster'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									Warminster Township homeowners and businesses need reliable water damage restoration services when emergencies occur. Our IICRC-certified water damage restoration team provides comprehensive 24/7 emergency response throughout Warminster Township (18974) and Lower Bucks County. Whether you&apos;re facing burst pipes, basement flooding, storm damage, or sewage backups, we deliver expert water extraction, structural drying, and complete property restoration to protect your valuable investment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Warminster&apos;s Water Damage Vulnerabilities</h4>
								<p>
									Warminster Township&apos;s developed residential and commercial landscape creates specific water damage challenges. The township&apos;s mix of mid-century homes, newer construction, and commercial properties means diverse water damage vulnerabilities. Many properties feature finished basements making water damage particularly costly. Warminster&apos;s location and drainage patterns mean heavy rainfall can quickly overwhelm sump pumps and foundation drainage systems. The area&apos;s dense development means storm water management is critical to preventing flood damage.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Water Damage Causes Throughout Warminster</h4>
								<p>
									Warminster property owners frequently experience water damage from basement flooding during severe weather events when sump pumps fail or drainage systems become overwhelmed. Frozen pipe bursts during Pennsylvania winters cause significant damage in homes with inadequate insulation. Water heater failures in basement mechanical rooms release large volumes of water. Storm damage including roof leaks and compromised siding allows water intrusion. Washing machine supply line failures, dishwasher leaks, and HVAC condensate issues also contribute to water damage incidents throughout the township.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Complete Water Damage Restoration Services</h4>
								<p>
									We provide comprehensive water damage restoration solutions for Warminster properties:
								</p>
								<ListWithTitle
									dataLayout={warminterServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">Our Proven Restoration Process</h4>
								<p>
									Our systematic approach ensures thorough, efficient restoration. We provide immediate emergency response, typically arriving within 60 minutes of your call with all necessary equipment. Our technicians conduct comprehensive damage assessment using moisture meters and thermal imaging cameras. We extract standing water immediately using truck-mounted and portable extraction systems. Strategic placement of commercial dehumidifiers and high-velocity air movers creates optimal drying conditions. We continuously monitor moisture levels throughout the drying process and apply EPA-registered antimicrobial treatments to prevent mold growth. Our reconstruction team completes all necessary repairs to return your property to pre-damage condition.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Immediate 24/7 Emergency Response</h4>
								<p>
									Water damage emergencies require immediate professional intervention. Our emergency response team operates 24 hours a day, 7 days a week, 365 days a year. When you call our emergency hotline, you&apos;ll speak directly with our dispatch coordinator who will immediately mobilize our restoration crew to your Warminster location with all necessary water extraction and structural drying equipment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Service Area: Warminster and Lower Bucks County</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Warminster Township (18974)</a></li>
											<li><a href="#">Jamison</a></li>
											<li><a href="#">Ivyland</a></li>
											<li><a href="#">Warrington</a></li>
											<li><a href="#">Hatboro</a></li>
											<li><a href="#">Horsham</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Southampton</a></li>
											<li><a href="#">Northampton</a></li>
											<li><a href="#">Richboro</a></li>
											<li><a href="#">Willow Grove</a></li>
											<li><a href="#">Furlong</a></li>
											<li><a href="#">All of Lower Bucks</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why Warminster Residents Trust Our Services</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified water damage restoration technicians with specialized training</li>
									<li>24/7/365 emergency response with rapid arrival times throughout Warminster</li>
									<li>Advanced water extraction technology including truck-mounted systems</li>
									<li>State-of-the-art moisture detection equipment including thermal imaging</li>
									<li>Commercial-grade structural drying equipment for efficient restoration</li>
									<li>Direct insurance billing and comprehensive claims documentation</li>
									<li>Detailed photographic documentation for insurance purposes</li>
									<li>Complete reconstruction services from demolition through final finishes</li>
									<li>Experience with all property types from residential to commercial</li>
									<li>Local family-owned company with deep Bucks County roots</li>
									<li>Transparent pricing and detailed written estimates</li>
								</ul>

								<p className="indent__top">
									When water damage affects your Warminster Township property, immediate professional response is critical to minimize damage and restoration costs. Contact our 24/7 emergency hotline for rapid water extraction, expert structural drying, and complete restoration services throughout Warminster and Lower Bucks County.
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
