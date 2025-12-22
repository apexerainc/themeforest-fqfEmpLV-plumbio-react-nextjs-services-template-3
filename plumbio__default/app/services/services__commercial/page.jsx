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
import {ComercialListData} from "../../_components/ServicesCommercial/ComercialListData";
import {dataServicesInclude} from '../../_components/ServicesCommercial/ServicesIncludeData';
import imageLayout from '../../../public/images/services/services_img01.jpg';

export default function ServicesCommercial() {
	return (
		<>
			<PageTitle dataTitle="Commercial Services" />
			<main id="tt-pageContent" className="overflow-hidden">
					<div className="section__indent ">
						<div className="container container__fluid-xl">
							<div className="md:flex md:gap-[30px] lg:gap-[60px] no-resize-text">
								<div className="lg:basis-2/3 md:basis-7/12">
									<SectionTitle
										dataSubtitle="commercial services"
										dataTitle="Need Water Damage Restoration for Your Commercial Property?"
										dataMaxWidth="630px"
									/>
									<div className="leading-none">
										<Image
											src={imageLayout}
											width={735}
											height={511}
											quality={0}
											loading={`eager`}
											alt='commercial services'
										/>
									</div>
									<p className={`${styles.indent__top2}`}>
										Whether you are a property manager, a real estate developer, or a commercial building owner, you are likely aware of just how critical rapid water damage response is to the operations of your property. When water damage occurs, it can create difficulty and stress for everyone involved. This is not the ideal situation, but if it occurs, we can guide you through it effectively and efficiently.
									</p>
									<h4 className="ttsubtitle ttsubtitle__top">Industries We Work Across are:</h4>
									<p>
									From hotels to schools, we serves all sizes and types of commercial locations. We have the necessary equipment and training to provide top-quality services wherever you need them.
									</p>
									<div className="sm:flex sm:gap-[30px] mt-[20px]">
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Shopping Centres</a></li>
												<li><a href="#">Secure Data Centres</a></li>
												<li><a href="#">Business Parks</a></li>
												<li><a href="#">Retirement Living</a></li>
												<li><a href="#">Schools</a></li>
												<li><a href="#">Commercial Real Estate Property </a></li>
											</ul>
										</div>
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Restaurants and Catering</a></li>
												<li><a href="#">Manufacturing Business’s</a></li>
												<li><a href="#">Retail</a></li>
												<li><a href="#">Aged Care</a></li>
												<li><a href="#">Hospitals</a></li>
												<li><a href="#">Prisons</a></li>
											</ul>
										</div>
									</div>
									<h4 className="ttsubtitle ttsubtitle__top">Extensive Experience for Water Damage Restoration</h4>
									<p>
										Customers love us for our quality craftsmanship, our professionalism, and our dedication to following all necessary restoration standards to keep everyone safe. We take on all types of commercial water damage projects, including emergency extraction, structural drying, and complete property restoration. For water damage restoration, we handle services such as:
									</p>
									<ListWithTitle
										dataLayout={dataServicesInclude}
										dataAddClass="grid md-max:gap-[16px] md:gap-[16px] indent__top"
									/>
									<h4 className="ttsubtitle ttsubtitle__top">Minimizing Business Interruption</h4>
									<p>
										For commercial properties, time is money. Every hour your business is closed due to water damage represents lost revenue and potentially lost customers. Our commercial water damage restoration services are designed to minimize downtime and get your business operational as quickly as possible. We work around your schedule when possible, offering after-hours and weekend services to reduce disruption to your operations.
									</p>
									<h4 className="ttsubtitle ttsubtitle__top">Large-Scale Water Damage Capabilities</h4>
									<p>
										Commercial water damage often involves larger areas and more complex scenarios than residential projects. Our team has the equipment, personnel, and experience to handle large-scale restoration projects. We have multiple truck-mounted extraction units, dozens of commercial dehumidifiers and air movers, and the staff to deploy them effectively. Whether you have 1,000 square feet or 100,000 square feet of water damage, we can handle it.
									</p>
									<h4 className="ttsubtitle ttsubtitle__top">Working With Commercial Insurance</h4>
									<p>
										Commercial property insurance claims can be complex, involving multiple parties, detailed documentation requirements, and thorough loss assessments. Our experienced team has worked with countless commercial insurance claims and understands what documentation is needed. We provide detailed moisture readings, photographic documentation, itemized estimates, and progress reports. We can work directly with your insurance adjuster to ensure your claim is processed efficiently and fairly.
									</p>
									<h4 className="ttsubtitle ttsubtitle__top">Specialized Equipment for Commercial Projects</h4>
									<p>
										Commercial water damage restoration requires industrial-grade equipment. We invest in the best technology available to ensure efficient, thorough restoration. Our equipment includes truck-mounted extraction systems that can remove thousands of gallons per hour, commercial dehumidifiers designed for large spaces, high-velocity air movers that create optimal drying conditions, moisture detection equipment including infrared cameras, and industrial air scrubbers for improved air quality during restoration.
									</p>
									<PromoLayout
										dataText="Request a bid for your next commercial water damage restoration project from our professional, experienced restoration company today!"
										dataScrImg="../images/services/promo01-img01.png"
										dataScrImg2="../images/services/promo01-img01.webp"
									/>
								</div>
								<div className={`${styles.aside__wrapper} lg:basis-1/3 md:basis-5/12 md-max:mt-[40px] sm-max:mt-[35px] no-resize-text`}>
									<div>
										<div className={`ttsubtitle`}>
											Commercial Services
										</div>
										<div className={`${styles.aside__content}`}>
											<ServicesListAside dataList={ComercialListData} />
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
					<div className="section__inner no-resize-text bg-no-repeat bg-center lazyload" data-bg="../images/extra-bg01.png">
						<div className="container container__fluid-xl no-resize-text">
							<SectionTitle
								dataSubtitle="we work with"
								dataTitle="Our Partners"
							/>
							<LogoPartners
								wrapperClass="grid sm-max:grid-cols-2 lg-max:grid-cols-3 lg:grid-cols-4 lg:gap-[30px] only-lg:gap-[20px]  only-md:gap-[20px] sm-max:gap-[15px] lg:mr-[40px] items-start"
							/>
						</div>
					</div>
			</main>
		</>
	)
}

