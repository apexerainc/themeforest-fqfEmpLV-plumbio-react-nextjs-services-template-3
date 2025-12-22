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

const newBritainServices = [
	{
		id: 1,
		title: 'Emergency Water Extraction:',
		text: 'Rapid response water extraction services using industrial-grade pumps and vacuums to remove standing water from basements, crawl spaces, and living areas.',
	},
	{
		id: 2,
		title: 'Advanced Structural Drying:',
		text: 'Professional structural drying with high-powered dehumidifiers and air circulation systems to eliminate moisture from walls, floors, and ceilings.',
	},
	{
		id: 3,
		title: 'Flood Damage Restoration:',
		text: 'Complete flood damage restoration including sewage cleanup, sanitization, and restoration of water-damaged materials and structures.',
	},
	{
		id: 4,
		title: 'Mold Prevention & Remediation:',
		text: 'Comprehensive mold prevention treatments and full-scale mold remediation services to protect your property and health.',
	},
	{
		id: 5,
		title: 'Content Pack-Out & Storage:',
		text: 'Professional content pack-out services with climate-controlled storage and detailed inventory management for your belongings.',
	},
	{
		id: 6,
		title: 'Insurance Documentation:',
		text: 'Complete documentation and insurance claim support with detailed moisture readings, photos, and loss assessment reports.',
	},
	{
		id: 7,
		title: 'Full Property Reconstruction:',
		text: 'End-to-end reconstruction services including drywall replacement, flooring installation, painting, and complete restoration to pre-loss condition.',
	},
];

export default function NewBritainServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in New Britain, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="new britain, pa"
									dataTitle="Professional Water Damage Restoration Services for New Britain and Central Bucks County"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in New Britain'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									Water damage emergencies in New Britain require immediate professional attention to prevent extensive property damage and costly repairs. Whether you&apos;re dealing with a burst pipe, basement flooding, storm damage, or sewage backup, our IICRC-certified water damage restoration team provides 24/7 emergency response throughout New Britain Township, New Britain Borough, and the surrounding Central Bucks County communities.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Understanding New Britain&apos;s Water Damage Challenges</h4>
								<p>
									New Britain&apos;s location in Central Bucks County presents unique water damage risks. The area&apos;s mixture of historic homes built in the early 1900s and newer residential developments means properties face different vulnerabilities. Older homes often have aging plumbing systems, outdated drainage solutions, and foundations susceptible to groundwater intrusion. Heavy rainfall and snowmelt from the Neshaminy Creek watershed can overwhelm drainage systems, leading to basement flooding and water intrusion issues throughout the township.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Causes of Water Damage in New Britain Properties</h4>
								<p>
									New Britain homeowners and businesses frequently experience water damage from multiple sources. Basement flooding during spring storms and heavy rainfall is particularly common due to the area&apos;s topography and proximity to water drainage routes. Frozen pipe bursts during harsh Pennsylvania winters can cause catastrophic water damage, releasing hundreds of gallons of water into walls and living spaces. Aging water heaters, washing machine failures, and HVAC condensate line backups are also frequent culprits. Additionally, sump pump failures during power outages or heavy storms leave basements vulnerable to rapid flooding.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Our Comprehensive New Britain Water Damage Restoration Services</h4>
								<p>
									We provide complete water damage restoration solutions tailored to New Britain properties:
								</p>
								<ListWithTitle
									dataLayout={newBritainServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">The Water Damage Restoration Process</h4>
								<p>
									Our proven restoration process begins with an immediate emergency response assessment. Upon arrival, our technicians perform a comprehensive property inspection using moisture meters, infrared cameras, and hygrometers to identify all affected areas, including hidden moisture pockets within walls and under flooring. We then extract standing water using powerful truck-mounted extraction units and portable pumps.
								</p>
								<p className="indent__top">
									Following water extraction, we implement strategic drying techniques using commercial-grade dehumidifiers and high-velocity air movers positioned throughout the affected areas. We continuously monitor moisture levels and adjust equipment placement to ensure thorough drying. All affected materials are evaluated for restoration or replacement. We apply antimicrobial treatments to prevent mold growth and sanitize areas affected by contaminated water. Finally, we complete all necessary reconstruction work to return your property to its pre-damage condition.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">24/7 Emergency Response Throughout New Britain</h4>
								<p>
									Water damage doesn&apos;t wait for convenient timing, and neither do we. Our emergency response team is available 24 hours a day, 7 days a week, including all holidays. When you call our emergency hotline, you&apos;ll speak directly with a dispatch coordinator who can immediately mobilize our restoration technicians to your New Britain location. We typically arrive within 60 minutes of your call, ready with all necessary equipment to begin water extraction and damage mitigation immediately.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Service Coverage: New Britain and Surrounding Areas</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">New Britain Borough (18901)</a></li>
											<li><a href="#">New Britain Township</a></li>
											<li><a href="#">Chalfont</a></li>
											<li><a href="#">Doylestown</a></li>
											<li><a href="#">Dublin</a></li>
											<li><a href="#">Line Lexington</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Hilltown</a></li>
											<li><a href="#">Bedminster</a></li>
											<li><a href="#">Perkasie</a></li>
											<li><a href="#">Silverdale</a></li>
											<li><a href="#">Fountainville</a></li>
											<li><a href="#">All of Central Bucks</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why New Britain Property Owners Choose Our Services</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified technicians with specialized water damage restoration training</li>
									<li>Advanced moisture detection technology including thermal imaging and hygrometers</li>
									<li>Rapid 24/7 emergency response with typical arrival times under 60 minutes</li>
									<li>Direct insurance billing and complete claims assistance</li>
									<li>Comprehensive documentation with photos, moisture readings, and detailed reports</li>
									<li>State-of-the-art water extraction and structural drying equipment</li>
									<li>Complete reconstruction services from start to finish</li>
									<li>Proven track record serving Central Bucks County communities</li>
									<li>Transparent pricing and detailed estimates</li>
									<li>Family-owned and operated with local expertise</li>
								</ul>

								<h4 className="ttsubtitle ttsubtitle__top">Working With Your Insurance Company</h4>
								<p className="indent__top">
									Navigating insurance claims during a water damage emergency can be overwhelming. Our team has extensive experience working with all major insurance providers and can bill directly to your insurance company. We provide comprehensive documentation including detailed moisture mapping, photographic evidence, and itemized estimates to support your claim. Our technicians are trained to work within insurance guidelines while ensuring your property receives the thorough restoration it needs.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Preventing Future Water Damage</h4>
								<p className="indent__top">
									After completing your restoration, we provide expert recommendations to help prevent future water damage incidents. This may include suggestions for sump pump upgrades, improved drainage solutions, basement waterproofing, regular plumbing inspections, and emergency preparedness planning. We believe in empowering New Britain property owners with the knowledge to protect their investments.
								</p>

								<p className="indent__top">
									When water damage strikes your New Britain property, immediate professional action is critical. Contact our emergency response team 24/7 for rapid water extraction, complete damage restoration, and expert reconstruction services. Our local team understands New Britain&apos;s unique water damage challenges and has the expertise and equipment to restore your property quickly and completely.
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
