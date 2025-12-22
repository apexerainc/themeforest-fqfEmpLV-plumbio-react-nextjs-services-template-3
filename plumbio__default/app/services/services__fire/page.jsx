//Style
import styles from "../../_components/ServicesSubPages/ServicesSubPages.module.css"
//Import Sections
import PageTitle from "../../_components/Common/PageTitle";
import SectionTitle from '../../_components/Common/SectionTitle';
import LogoPartners from '../../_components/Common/LogoPartners';
//Import Layout
import Image from 'next/legacy/image';
import PromoLayout from '../../_components/ServicesSubPages/PromoLayout';
import ListWithTitle from '../../_components/Common/ListWithTitle';
//Import Aside
import PromoAside from '../../_components/ServicesSubPages/PromoAside';
import BoxListAside from '../../_components/ServicesSubPages/BoxListAside';
import FormAside from '../../_components/ServicesSubPages/FormAside';
import ServicesListAside from '../../_components/ServicesSubPages/ServicesListAside';
//Import Data
import {ReasonsListData} from "../../_components/Services/AsideReasonsListData";
import imageLayout from '../../../public/images/services/services_img01.jpg';

const FireServicesListData = [
	{ id: 1, text: `Fire & Smoke Damage Assessment` },
	{ id: 2, text: `Soot & Ash Removal` },
	{ id: 3, text: `Odor Elimination` },
	{ id: 4, text: `Structural Cleaning & Repair` },
	{ id: 5, text: `Content Pack-Out & Storage` },
	{ id: 6, text: `Board-Up & Security` },
	{ id: 7, text: `Complete Fire Restoration` },
	{ id: 8, text: `Insurance Claims Assistance` },
];

const dataFireServicesInclude = [
	{
		id: 1,
		title: 'Fire Damage Assessment:',
		text: 'After a fire, a thorough assessment is critical to understand the full extent of damage. Our experts evaluate structural integrity, smoke penetration, and salvageable materials to create a comprehensive restoration plan.',
	},
	{
		id: 2,
		title: 'Smoke & Soot Removal:',
		text: 'Smoke and soot can penetrate deep into materials and cause ongoing damage. We use specialized equipment and techniques to remove all traces of smoke residue from walls, ceilings, and personal belongings.',
	},
	{
		id: 3,
		title: 'Odor Elimination:',
		text: 'Fire leaves behind persistent odors that can linger for months. Our advanced deodorization techniques, including thermal fogging and ozone treatment, completely eliminate smoke odors from your property.',
	},
	{
		id: 4,
		title: 'Complete Restoration:',
		text: "From cleaning and repairs to complete reconstruction, we handle every aspect of fire damage restoration. Our goal is to return your property to its pre-fire condition as quickly as possible.",
	},
];

//Page Layout
export default function ServicesFire() {
	return (
		<>
				<PageTitle dataTitle="Fire Damage Restoration" />
				<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
							<div className="md:flex md:gap-[30px] lg:gap-[60px]">
								<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
									<SectionTitle
										dataSubtitle="fire damage restoration"
										dataTitle="Expert Fire Damage Restoration Services"
										dataMaxWidth="630px"
									/>
									<div className="leading-none">
										<Image
											src={imageLayout}
											width={735}
											height={511}
											quality={0}
											alt='fire damage restoration'
											loading={`eager`}
										/>
									</div>
									<p className={`${styles.indent__top2}`}>
										Experiencing fire damage is devastating. Beyond the flames, smoke and soot can cause extensive damage throughout your property. Our certified fire damage restoration specialists respond quickly to assess damage, prevent further deterioration, and begin the restoration process. We handle everything from initial board-up and security to complete restoration, working directly with your insurance company to make the process as smooth as possible.
									</p>
									<div className="sm:flex sm:gap-[30px] mt-[20px]">
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Residential Properties</a></li>
												<li><a href="#">Commercial Buildings</a></li>
												<li><a href="#">Industrial Facilities</a></li>
												<li><a href="#">Multi-Family Units</a></li>
												<li><a href="#">Historic Properties</a></li>
												<li><a href="#">Educational Facilities</a></li>
											</ul>
										</div>
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Restaurants</a></li>
												<li><a href="#">Retail Stores</a></li>
												<li><a href="#">Office Buildings</a></li>
												<li><a href="#">Healthcare Facilities</a></li>
												<li><a href="#">Hotels & Lodging</a></li>
												<li><a href="#">Houses of Worship</a></li>
											</ul>
										</div>
									</div>
									<h4 className="ttsubtitle ttsubtitle__top">Our Fire Damage Restoration Services include:</h4>
									<ListWithTitle
										dataLayout={dataFireServicesInclude}
										dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
									/>
									<h5 className="ttsubtitle ttsubtitle__top">Complete Fire Restoration Process</h5>
									<p>
										Fire damage restoration requires specialized knowledge and equipment. From the moment we arrive, our team works systematically to stabilize your property, remove hazardous materials, and begin the cleaning process. We understand the emotional toll of fire damage and work with compassion while delivering professional results.
									</p>
									<p className="indent__top">
										When you trust Water Damage Repairs and Restoration Pros - Doylestown for fire restoration, you can count on us to handle every detail with care and expertise. We work closely with insurance companies and keep you informed throughout the entire process.
									</p>
									<PromoLayout
										dataText="Contact us today for immediate fire damage restoration services. Our team is ready 24/7 to help you recover from fire damage."
										dataScrImg="../images/services/promo01-img01.png"
										dataScrImg2="../images/services/promo01-img01.webp"
									/>
								</div>
								<div className={`${styles.aside__wrapper} lg:basis-1/3 md:basis-5/12 md-max:mt-[40px] sm-max:mt-[35px] no-resize-text`}>
									<div>
										<div className={`ttsubtitle`}>
											Fire Restoration Services
										</div>
										<div className={`${styles.aside__content}`}>
											<ServicesListAside dataList={FireServicesListData} />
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
										dataTitle="Book Restoration Service Now!"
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
						<div className="container container__fluid-lg">
							<LogoPartners />
						</div>
					</div>
				</main>
		</>
	)
}
