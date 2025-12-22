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

const dublinServices = [
	{
		id: 1,
		title: 'Emergency Water Extraction:',
		text: 'Rapid emergency water removal using industrial-grade extraction equipment to quickly remove standing water from all areas.',
	},
	{
		id: 2,
		title: 'Structural Drying:',
		text: 'Professional structural drying services with commercial dehumidifiers and air movers to eliminate moisture completely.',
	},
	{
		id: 3,
		title: 'Flood Damage Restoration:',
		text: 'Complete flood cleanup including sewage removal, sanitization, and full property restoration services.',
	},
	{
		id: 4,
		title: 'Thermal Imaging:',
		text: 'Advanced thermal imaging technology to detect hidden moisture in walls, ceilings, and floors.',
	},
	{
		id: 5,
		title: 'Mold Remediation:',
		text: 'Comprehensive mold prevention and remediation services to protect your property and health.',
	},
	{
		id: 6,
		title: 'Insurance Support:',
		text: 'Complete insurance documentation and claims assistance with direct billing available.',
	},
	{
		id: 7,
		title: 'Property Reconstruction:',
		text: 'Full reconstruction services including all necessary repairs to restore your property completely.',
	},
];

export default function DublinServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in Dublin, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="dublin, pa"
									dataTitle="Professional Water Damage Restoration Services for Dublin Borough"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in Dublin'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									Dublin Borough and the surrounding Bedminster Township communities need reliable water damage restoration services when emergencies strike. Our IICRC-certified water damage restoration team provides 24/7 emergency response throughout Dublin (18917) and Central Bucks County. From burst pipes and basement flooding to storm damage and water heater failures, we deliver expert water extraction, structural drying, and complete property restoration services to protect your home or business.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Dublin&apos;s Water Damage Challenges</h4>
								<p>
									Dublin&apos;s small-town character and mix of historic and modern properties create unique water damage vulnerabilities. The borough&apos;s location in Central Bucks County means properties face seasonal water damage risks from spring flooding, summer storms, and winter freeze-thaw cycles. Many Dublin homes feature basements susceptible to water intrusion, and the area&apos;s older properties may have aging plumbing systems and foundation drainage that no longer provides adequate protection against water damage.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Water Damage Causes in Dublin</h4>
								<p>
									Dublin property owners frequently encounter water damage from basement flooding during heavy rainfall events, particularly when sump pumps fail or drainage systems become overwhelmed. Frozen pipe bursts during harsh Pennsylvania winters are common in older homes. Water heater failures, washing machine leaks, roof damage from storms, and HVAC condensate line issues all contribute to water damage incidents throughout Dublin Borough and surrounding areas.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Comprehensive Water Damage Restoration Services</h4>
								<p>
									We provide complete water damage restoration solutions for Dublin properties:
								</p>
								<ListWithTitle
									dataLayout={dublinServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">Our Professional Restoration Process</h4>
								<p>
									Our systematic approach ensures thorough restoration. We provide immediate emergency response, typically arriving within 60 minutes of your call. Our technicians conduct a comprehensive assessment using moisture detection equipment and thermal imaging. We extract standing water immediately using powerful truck-mounted and portable systems. Strategic placement of commercial dehumidifiers and air movers creates optimal drying conditions. We continuously monitor moisture levels and apply antimicrobial treatments to prevent mold. Our reconstruction team completes all necessary repairs to return your property to pre-damage condition.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">24/7 Emergency Response in Dublin</h4>
								<p>
									Water damage emergencies require immediate professional attention. Our emergency response team is available 24 hours a day, 7 days a week, including all holidays. When you call our emergency hotline, you&apos;ll speak directly with our dispatch team who will immediately send technicians to your Dublin location.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Service Area: Dublin and Surrounding Communities</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Dublin Borough (18917)</a></li>
											<li><a href="#">Bedminster Township</a></li>
											<li><a href="#">Perkasie</a></li>
											<li><a href="#">Chalfont</a></li>
											<li><a href="#">Doylestown</a></li>
											<li><a href="#">New Britain</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Hilltown</a></li>
											<li><a href="#">Silverdale</a></li>
											<li><a href="#">Line Lexington</a></li>
											<li><a href="#">Blooming Glen</a></li>
											<li><a href="#">Fountainville</a></li>
											<li><a href="#">All of Central Bucks</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why Dublin Residents Choose Us</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified water damage restoration specialists</li>
									<li>24/7/365 emergency response with rapid deployment</li>
									<li>Advanced water extraction and drying technology</li>
									<li>Thermal imaging for hidden moisture detection</li>
									<li>Direct insurance billing and claims support</li>
									<li>Comprehensive documentation for insurance purposes</li>
									<li>Complete reconstruction services</li>
									<li>Local family-owned company serving Bucks County</li>
								</ul>

								<p className="indent__top">
									When water damage affects your Dublin property, immediate professional response is essential. Contact our 24/7 emergency hotline for rapid water extraction, expert structural drying, and complete restoration services throughout Dublin Borough and Central Bucks County.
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
