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

const chalfontServices = [
	{
		id: 1,
		title: 'Rapid Water Extraction:',
		text: 'Immediate emergency water removal using powerful extraction equipment to quickly remove standing water from basements, living areas, and crawl spaces.',
	},
	{
		id: 2,
		title: 'Professional Structural Drying:',
		text: 'Complete structural drying services with commercial dehumidifiers and air movers to eliminate moisture from walls, floors, and ceilings.',
	},
	{
		id: 3,
		title: 'Flood Damage Restoration:',
		text: 'Comprehensive flood cleanup and restoration including contaminated water removal, sanitization, and complete property restoration.',
	},
	{
		id: 4,
		title: 'Advanced Moisture Detection:',
		text: 'State-of-the-art moisture detection using thermal imaging and hygrometers to identify all water damage including hidden moisture.',
	},
	{
		id: 5,
		title: 'Mold Remediation Services:',
		text: 'Complete mold remediation including containment, removal, air filtration, and prevention treatments to protect your health.',
	},
	{
		id: 6,
		title: 'Insurance Documentation:',
		text: 'Thorough documentation and insurance claim assistance with detailed reports, photos, and direct billing to insurance companies.',
	},
	{
		id: 7,
		title: 'Complete Reconstruction:',
		text: 'Full reconstruction services including drywall, flooring, painting, and all finishing work to restore your property completely.',
	},
];

export default function ChalfontServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in Chalfont, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="chalfont, pa"
									dataTitle="Professional Water Damage Restoration and Emergency Services for Chalfont Borough"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in Chalfont'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									Chalfont Borough homeowners and businesses need reliable water damage restoration services when emergencies strike. Our IICRC-certified water damage restoration team provides comprehensive 24/7 emergency response throughout Chalfont (18914) and surrounding New Britain Township areas. From burst pipes and basement flooding to storm damage and sewage backups, we deliver expert water extraction, structural drying, and complete property restoration services to protect your valuable investment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Water Damage Challenges in Chalfont Properties</h4>
								<p>
									Chalfont&apos;s compact borough layout and mix of residential and commercial properties create specific water damage vulnerabilities. The area&apos;s older housing stock, many built in the mid-20th century, often features aging plumbing systems, outdated sump pumps, and foundation drainage that may no longer be adequate for today&apos;s severe weather events. Combined with Pennsylvania&apos;s harsh winters, heavy spring rains, and summer thunderstorms, Chalfont properties face year-round water damage risks.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Water Damage Scenarios in Chalfont</h4>
								<p>
									Chalfont property owners frequently encounter water damage from basement flooding during heavy rainfall when sump pumps fail or become overwhelmed. Winter pipe bursts are particularly common in older homes with inadequate insulation. Water heater failures in basement mechanical rooms can release 40-50 gallons within minutes. Storm damage including roof leaks and window failures allow water intrusion that saturates insulation and drywall. Additionally, washing machine supply lines, dishwasher leaks, and HVAC issues contribute to water damage incidents throughout the borough.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Comprehensive Chalfont Water Damage Restoration Services</h4>
								<p>
									We provide complete water damage restoration solutions for Chalfont properties:
								</p>
								<ListWithTitle
									dataLayout={chalfontServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">Our Water Damage Restoration Process</h4>
								<p>
									Our systematic approach ensures thorough restoration. Upon receiving your emergency call, we immediately dispatch our crew to your Chalfont property, typically arriving within 60 minutes. We conduct a comprehensive assessment using moisture meters and thermal imaging to identify all affected areas. Water extraction begins immediately using industrial pumps and vacuums. We then implement strategic drying with commercial dehumidifiers and air movers while continuously monitoring moisture levels. All affected materials are evaluated and treated with antimicrobials to prevent mold growth. Finally, our reconstruction team completes all necessary repairs to return your property to pre-damage condition.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">24/7 Emergency Response in Chalfont</h4>
								<p>
									Water damage emergencies don&apos;t wait for business hours. Our emergency hotline operates 24/7/365. When you call, you&apos;ll speak directly with our dispatch team who will immediately send technicians to your Chalfont location with all necessary equipment for water extraction and damage mitigation.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Serving Chalfont and Surrounding Communities</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Chalfont Borough (18914)</a></li>
											<li><a href="#">New Britain</a></li>
											<li><a href="#">Doylestown</a></li>
											<li><a href="#">Hilltown</a></li>
											<li><a href="#">Dublin</a></li>
											<li><a href="#">Perkasie</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Line Lexington</a></li>
											<li><a href="#">Montgomeryville</a></li>
											<li><a href="#">Hatfield</a></li>
											<li><a href="#">Lansdale</a></li>
											<li><a href="#">Souderton</a></li>
											<li><a href="#">All of Central Bucks</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why Chalfont Property Owners Choose Us</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified water damage restoration specialists</li>
									<li>24/7 emergency response with rapid arrival times</li>
									<li>Advanced water extraction and drying technology</li>
									<li>Thermal imaging for hidden moisture detection</li>
									<li>Direct insurance billing and claims support</li>
									<li>Complete documentation for insurance purposes</li>
									<li>Full reconstruction services from start to finish</li>
									<li>Local family-owned company serving Bucks County</li>
								</ul>

								<p className="indent__top">
									When water damage affects your Chalfont property, immediate professional response is essential. Contact our 24/7 emergency hotline for rapid water extraction, expert structural drying, and complete restoration services throughout Chalfont Borough and Central Bucks County.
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
