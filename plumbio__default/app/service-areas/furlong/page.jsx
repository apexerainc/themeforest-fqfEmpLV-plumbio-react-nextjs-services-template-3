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

const furlongServices = [
	{
		id: 1,
		title: 'Emergency Water Removal:',
		text: '24/7 emergency water extraction services to rapidly remove standing water from basements, living areas, and crawl spaces.',
	},
	{
		id: 2,
		title: 'Professional Drying:',
		text: 'Complete structural drying with commercial-grade equipment to eliminate moisture from walls, floors, and ceilings.',
	},
	{
		id: 3,
		title: 'Moisture Detection:',
		text: 'Advanced thermal imaging and moisture detection to identify all water damage including hidden moisture pockets.',
	},
	{
		id: 4,
		title: 'Mold Prevention:',
		text: 'Antimicrobial treatments and mold prevention services to protect your property from dangerous mold growth.',
	},
	{
		id: 5,
		title: 'Content Restoration:',
		text: 'Professional content pack-out, cleaning, and restoration services for salvageable belongings.',
	},
	{
		id: 6,
		title: 'Insurance Claims:',
		text: 'Complete insurance documentation and claims assistance with direct billing to insurance companies.',
	},
	{
		id: 7,
		title: 'Full Reconstruction:',
		text: 'Complete reconstruction services including drywall, flooring, painting, and all finishing work.',
	},
];

export default function FurlongServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in Furlong, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="furlong, pa"
									dataTitle="Expert Water Damage Restoration Services for Furlong and Doylestown Township"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in Furlong'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									Furlong homeowners and businesses need reliable water damage restoration services when emergencies occur. Our IICRC-certified water damage restoration team provides comprehensive 24/7 emergency response throughout Furlong (18925) and Doylestown Township. Whether you&apos;re dealing with burst pipes, basement flooding, storm damage, or sewage backups, we deliver expert water extraction, structural drying, and complete property restoration to protect your valuable investment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Water Damage Risks in Furlong</h4>
								<p>
									Furlong&apos;s location in Doylestown Township presents unique water damage challenges. The area&apos;s mix of established neighborhoods and newer developments means properties face varied water damage vulnerabilities. Many homes feature finished basements, making water damage particularly costly. Spring flooding, summer storms, and winter freeze-thaw cycles create year-round water damage risks. Aging plumbing in older homes combined with drainage challenges in newer properties contribute to water damage incidents throughout the community.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Water Damage Causes</h4>
								<p>
									Furlong property owners frequently experience water damage from basement flooding during heavy rainfall, frozen pipe bursts during harsh winters, water heater failures, washing machine supply line ruptures, storm-related roof leaks, and HVAC condensate line backups. Sump pump failures during power outages or mechanical breakdown leave basements vulnerable to rapid flooding.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Complete Water Damage Restoration Services</h4>
								<p>
									We provide comprehensive restoration solutions for Furlong properties:
								</p>
								<ListWithTitle
									dataLayout={furlongServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">Our Restoration Process</h4>
								<p>
									Our systematic approach ensures thorough restoration. We provide immediate emergency response, arriving within 60 minutes with all necessary equipment. Our technicians conduct comprehensive damage assessment using moisture detection technology. We extract standing water immediately, implement strategic drying with commercial equipment, continuously monitor moisture levels, and apply antimicrobial treatments. Our reconstruction team completes all repairs to restore your property completely.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">24/7 Emergency Response</h4>
								<p>
									Our emergency response team operates 24/7/365. When you call, you&apos;ll speak directly with our dispatch coordinator who will immediately mobilize our technicians to your Furlong location with all necessary water extraction and drying equipment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Service Area: Furlong and Surrounding Communities</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Furlong (18925)</a></li>
											<li><a href="#">Doylestown Township</a></li>
											<li><a href="#">Doylestown Borough</a></li>
											<li><a href="#">Warrington</a></li>
											<li><a href="#">Jamison</a></li>
											<li><a href="#">Buckingham</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">New Britain</a></li>
											<li><a href="#">Chalfont</a></li>
											<li><a href="#">Warminster</a></li>
											<li><a href="#">Ivyland</a></li>
											<li><a href="#">Richboro</a></li>
											<li><a href="#">All of Central Bucks</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why Furlong Property Owners Choose Us</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified water damage restoration technicians</li>
									<li>24/7 emergency response with rapid arrival times</li>
									<li>Advanced water extraction and structural drying equipment</li>
									<li>Thermal imaging and moisture detection technology</li>
									<li>Direct insurance billing and comprehensive claims support</li>
									<li>Complete documentation with photos and moisture readings</li>
									<li>Full reconstruction services from start to finish</li>
									<li>Local family-owned company serving Bucks County</li>
								</ul>

								<p className="indent__top">
									When water damage strikes your Furlong property, immediate professional action is critical. Contact our 24/7 emergency hotline for rapid water extraction, expert structural drying, and complete restoration services throughout Furlong and Doylestown Township.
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
