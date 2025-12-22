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

const pipersvilleServices = [
	{
		id: 1,
		title: 'Emergency Water Extraction:',
		text: 'Rapid emergency water removal using truck-mounted and portable extraction equipment to quickly eliminate standing water.',
	},
	{
		id: 2,
		title: 'Structural Drying Services:',
		text: 'Professional structural drying with commercial dehumidifiers and air movers to completely eliminate moisture.',
	},
	{
		id: 3,
		title: 'Storm Damage Restoration:',
		text: 'Complete storm water damage restoration including roof leak cleanup, window damage repair, and flood restoration.',
	},
	{
		id: 4,
		title: 'Advanced Moisture Detection:',
		text: 'Thermal imaging and moisture meters to identify all water damage including hidden moisture in building materials.',
	},
	{
		id: 5,
		title: 'Mold Remediation:',
		text: 'Comprehensive mold prevention and remediation services to protect your property and family health.',
	},
	{
		id: 6,
		title: 'Insurance Documentation:',
		text: 'Complete insurance claim support with detailed documentation, photos, and direct billing services.',
	},
	{
		id: 7,
		title: 'Complete Reconstruction:',
		text: 'Full property reconstruction including all necessary repairs to restore your property to pre-damage condition.',
	},
];

export default function PipersvilleServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in Pipersville, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="pipersville, pa"
									dataTitle="Professional Water Damage Restoration Services for Pipersville and Upper Bucks County"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in Pipersville'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									Pipersville homeowners and businesses deserve reliable water damage restoration services when emergencies strike. Our IICRC-certified water damage restoration specialists provide 24/7 emergency response throughout Pipersville (18947), Bedminster Township, and Upper Bucks County. From burst pipes and basement flooding to storm damage and sewage backups, we deliver expert water extraction, structural drying, and complete property restoration services.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Pipersville&apos;s Water Damage Challenges</h4>
								<p>
									Pipersville&apos;s rural character and historic properties create unique water damage vulnerabilities. The area&apos;s location in Upper Bucks County means properties face water damage risks from spring flooding, severe summer storms, and harsh winter conditions. Many homes feature historic architecture, aging plumbing systems, and foundation drainage that may need upgrading. Private wells, septic systems, and longer driveways can complicate emergency response and water damage restoration efforts.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Water Damage Causes in Pipersville</h4>
								<p>
									Pipersville property owners frequently encounter water damage from various sources including basement flooding during heavy rainfall, frozen pipe bursts in historic homes during winter, water heater failures, well pump malfunctions, storm damage to roofs and siding, washing machine supply line ruptures, and HVAC condensate drainage issues. The area&apos;s beautiful mature trees can cause storm damage that compromises roof weatherproofing.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Comprehensive Water Damage Restoration Services</h4>
								<p>
									We provide complete water damage restoration solutions for Pipersville properties:
								</p>
								<ListWithTitle
									dataLayout={pipersvilleServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">Our Restoration Process</h4>
								<p>
									Our proven restoration process ensures thorough results. We provide immediate emergency response throughout Pipersville, typically arriving within 60 minutes with all necessary equipment. Our technicians conduct comprehensive damage assessment using advanced moisture detection technology. We extract standing water immediately using powerful extraction systems. Strategic placement of commercial-grade dehumidifiers and air movers creates optimal drying conditions. We continuously monitor moisture levels and apply antimicrobial treatments to prevent mold. Our reconstruction team completes all necessary repairs to fully restore your property.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">24/7 Emergency Response Throughout Pipersville</h4>
								<p>
									Water damage requires immediate professional attention. Our emergency response team operates 24 hours a day, 7 days a week, 365 days a year. When you call our emergency hotline, you&apos;ll speak directly with our dispatch team who will immediately send technicians to your Pipersville location with all necessary water extraction and drying equipment.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Service Coverage: Pipersville and Upper Bucks County</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Pipersville (18947)</a></li>
											<li><a href="#">Bedminster Township</a></li>
											<li><a href="#">Dublin</a></li>
											<li><a href="#">Perkasie</a></li>
											<li><a href="#">Buckingham</a></li>
											<li><a href="#">Plumstead</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Doylestown</a></li>
											<li><a href="#">New Hope</a></li>
											<li><a href="#">Solebury</a></li>
											<li><a href="#">Tinicum</a></li>
											<li><a href="#">Riegelsville</a></li>
											<li><a href="#">All of Upper Bucks</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why Pipersville Residents Choose Us</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified water damage restoration specialists</li>
									<li>24/7/365 emergency response with rapid deployment</li>
									<li>Advanced water extraction and drying technology</li>
									<li>Thermal imaging for hidden moisture detection</li>
									<li>Experience with historic properties and rural homes</li>
									<li>Direct insurance billing and claims support</li>
									<li>Comprehensive documentation for insurance purposes</li>
									<li>Full reconstruction services from start to finish</li>
									<li>Local family-owned company serving Upper Bucks County</li>
								</ul>

								<p className="indent__top">
									When water damage affects your Pipersville property, immediate professional response is essential. Contact our 24/7 emergency hotline for rapid water extraction, expert structural drying, and complete restoration services throughout Pipersville and Upper Bucks County.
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
