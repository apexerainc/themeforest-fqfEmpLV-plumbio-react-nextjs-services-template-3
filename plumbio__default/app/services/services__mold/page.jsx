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
import imageLayout from '../../../public/images/services/services_img02.jpg';

const MoldServicesListData = [
	{ id: 1, text: `Mold Inspection & Testing` },
	{ id: 2, text: `Mold Remediation` },
	{ id: 3, text: `Air Quality Testing` },
	{ id: 4, text: `Containment & Removal` },
	{ id: 5, text: `HEPA Filtration` },
	{ id: 6, text: `Antimicrobial Treatment` },
	{ id: 7, text: `Prevention Solutions` },
	{ id: 8, text: `Post-Remediation Verification` },
];

const dataMoldServicesInclude = [
	{
		id: 1,
		title: 'Mold Inspection & Testing:',
		text: 'Professional mold inspection identifies the type and extent of mold growth in your property. We use advanced moisture meters, thermal imaging, and air quality tests to locate hidden mold and determine the source of moisture.',
	},
	{
		id: 2,
		title: 'Safe Mold Removal:',
		text: 'Our certified technicians follow strict protocols to safely remove mold without spreading spores. We use containment barriers, negative air pressure, and HEPA filtration to protect unaffected areas during remediation.',
	},
	{
		id: 3,
		title: 'Air Quality Restoration:',
		text: 'Mold spores can severely impact indoor air quality and health. We use industrial air scrubbers with HEPA filters and antimicrobial treatments to eliminate airborne mold spores and restore healthy air quality.',
	},
	{
		id: 4,
		title: 'Prevention & Protection:',
		text: "After remediation, we identify and address the moisture source to prevent future mold growth. This may include improving ventilation, repairing leaks, or installing dehumidification systems.",
	},
];

//Page Layout
export default function ServicesMold() {
	return (
		<>
				<PageTitle dataTitle="Mold Remediation" />
				<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
							<div className="md:flex md:gap-[30px] lg:gap-[60px]">
								<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
									<SectionTitle
										dataSubtitle="mold remediation"
										dataTitle="Professional Mold Remediation Services"
										dataMaxWidth="630px"
									/>
									<div className="leading-none">
										<Image
											src={imageLayout}
											width={735}
											height={511}
											quality={0}
											alt='mold remediation'
											loading={`eager`}
										/>
									</div>
									<p className={`${styles.indent__top2}`}>
										Mold growth can pose serious health risks and cause structural damage to your property. Our certified mold remediation specialists use industry-leading techniques and equipment to safely remove mold and prevent future growth. We follow strict EPA and IICRC guidelines to ensure complete mold removal while protecting the health of your family or employees. From initial inspection to final clearance testing, we handle every aspect of mold remediation professionally and efficiently.
									</p>
									<div className="sm:flex sm:gap-[30px] mt-[20px]">
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Residential Homes</a></li>
												<li><a href="#">Commercial Buildings</a></li>
												<li><a href="#">Schools & Daycares</a></li>
												<li><a href="#">Healthcare Facilities</a></li>
												<li><a href="#">Basements & Crawl Spaces</a></li>
												<li><a href="#">Attics & Roof Spaces</a></li>
											</ul>
										</div>
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Bathrooms & Kitchens</a></li>
												<li><a href="#">HVAC Systems</a></li>
												<li><a href="#">Warehouses</a></li>
												<li><a href="#">Apartment Buildings</a></li>
												<li><a href="#">Office Spaces</a></li>
												<li><a href="#">Retail Locations</a></li>
											</ul>
										</div>
									</div>
									<h4 className="ttsubtitle ttsubtitle__top">Our Mold Remediation Services include:</h4>
									<ListWithTitle
										dataLayout={dataMoldServicesInclude}
										dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
									/>
									<h5 className="ttsubtitle ttsubtitle__top">Comprehensive Mold Solutions</h5>
									<p>
										Mold remediation requires more than just cleaning visible growth. Our comprehensive approach addresses the root cause of mold, removes all contaminated materials, treats affected surfaces, and implements prevention strategies. We use state-of-the-art equipment including HEPA vacuums, air scrubbers, and moisture detection tools.
									</p>
									<p className="indent__top">
										When you choose Water Damage Repairs and Restoration Pros - Doylestown for mold remediation, you&apos;re choosing a team committed to your health and safety. We provide detailed documentation for insurance purposes and ensure your property is safe before we complete the job.
									</p>
									<PromoLayout
										dataText="Don't let mold compromise your health or property. Contact us today for professional mold inspection and remediation services."
										dataScrImg="../images/services/promo01-img01.png"
										dataScrImg2="../images/services/promo01-img01.webp"
									/>
								</div>
								<div className={`${styles.aside__wrapper} lg:basis-1/3 md:basis-5/12 md-max:mt-[40px] sm-max:mt-[35px] no-resize-text`}>
									<div>
										<div className={`ttsubtitle`}>
											Mold Services
										</div>
										<div className={`${styles.aside__content}`}>
											<ServicesListAside dataList={MoldServicesListData} />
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
										dataTitle="Book Mold Remediation Now!"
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
