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
import {ServicesListData} from "../../_components/ServicesResidential/ServicesListData";
import {dataServicesInclude} from '../../_components/ServicesResidential/ServicesIncludeData';
import imageLayout from '../../../public/images/services/services_img03.jpg';
//Page Layout
export default function ServicesResidential() {
	return (
		<>
				<PageTitle dataTitle="Residential Services" />
				<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
							<div className="md:flex md:gap-[30px] lg:gap-[60px]">
								<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
									<SectionTitle
										dataSubtitle="residential services"
										dataTitle="Need Water Damage Restoration for Your Residential Property?"
										dataMaxWidth="630px"
									/>
									<div className="leading-none">
										<Image
											src={imageLayout}
											width={735}
											height={511}
											quality={0}
											alt='residential services'
											loading={`eager`}
										/>
									</div>
									<p className={`${styles.indent__top2}`}>
										Are you dealing with water damage in your home? We handle all types of residential water damage restoration services, including extraction, drying, and complete restoration. Regardless of whether you need help with the entire project or just certain aspects, our team of experienced restoration specialists can help. Our top priority is providing you with quality restoration work in a stress-free environment, so you don&apos;t have to worry about further damage to your home. We provide comprehensive water damage restoration for all types of residential properties and situations:
									</p>
									<div className="sm:flex sm:gap-[30px] mt-[20px]">
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Single Family Homes</a></li>
												<li><a href="#">Townhouses & Condos</a></li>
												<li><a href="#">Apartments</a></li>
												<li><a href="#">Historic Homes</a></li>
												<li><a href="#">Vacation Properties</a></li>
												<li><a href="#">Rental Properties</a></li>
											</ul>
										</div>
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Basement Flooding</a></li>
												<li><a href="#">Kitchen Water Damage</a></li>
												<li><a href="#">Bathroom Flooding</a></li>
												<li><a href="#">Attic Water Damage</a></li>
												<li><a href="#">Crawl Space Water Issues</a></li>
												<li><a href="#">Hardwood Floor Water Damage</a></li>
											</ul>
										</div>
									</div>
									<h4 className="ttsubtitle ttsubtitle__top">Our Residential Water Damage Services include:</h4>
									<ListWithTitle
										dataLayout={dataServicesInclude}
										dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
									/>
									<h4 className="ttsubtitle ttsubtitle__top">Understanding Residential Water Damage</h4>
									<p>
										Water damage in residential properties can result from numerous sources - burst pipes, appliance leaks, roof damage, basement flooding, sewage backups, and natural disasters. Regardless of the cause, immediate professional response is critical to prevent secondary damage like mold growth, structural deterioration, and permanent damage to personal belongings.
									</p>
									<p className="indent__top">
										The longer water sits, the more damage it causes. Within 24-48 hours, mold can begin growing. Wood can start warping and swelling. Drywall begins to break down. Metal surfaces can rust. These are just some of the reasons why rapid water extraction and professional drying are essential components of water damage restoration.
									</p>
									<h4 className="ttsubtitle ttsubtitle__top">Our Comprehensive Restoration Process</h4>
									<p>
										Our residential water damage restoration process follows industry standards set by the IICRC (Institute of Inspection, Cleaning and Restoration Certification). First, we conduct a thorough inspection and damage assessment using moisture meters and thermal imaging to identify all affected areas. Then we extract standing water using powerful truck-mounted and portable extraction equipment. Next, we implement strategic drying techniques with commercial-grade dehumidifiers and air movers. Throughout the process, we monitor moisture levels daily to ensure complete drying. Finally, we clean and sanitize all affected areas and restore your home to pre-damage condition.
									</p>
									<h4 className="ttsubtitle ttsubtitle__top">Why Choose Professional Restoration?</h4>
									<p>
										While some homeowners may consider tackling water damage cleanup themselves, professional restoration offers significant advantages. We have specialized equipment that removes water and dries structures far more effectively than consumer-grade equipment. Our technicians are trained to identify hidden moisture that can lead to mold growth and structural problems. We can work directly with your insurance company, providing proper documentation and ensuring your claim is handled correctly. Most importantly, professional restoration minimizes the risk of future problems by ensuring complete moisture removal.
									</p>
									<h5 className="ttsubtitle ttsubtitle__top">Water Damage for Your Residential Property</h5>
									<p>
										When water damage occurs in your home due to flooding, burst pipes, or other issues, there are many aspects of the restoration that should be handled by a professional. While there may be some cleanup steps you could attempt on your own, you are better off leaving it in the hands of experienced restoration specialists who know how to handle water extraction and drying according to industry standards.
									</p>
									<p className="indent__top">
										When you trust our family owned and operated company for the restoration needs of your property, you can count on us to go the extra mile to ensure you are happy with the finished product. We aren&apos;t satisfied unless you are!
									</p>
									<PromoLayout
										dataText="Request a bid for your next residential water damage restoration project from our professional, experienced restoration company today!"
										dataScrImg="../images/services/promo01-img01.png"
										dataScrImg2="../images/services/promo01-img01.webp"
									/>
								</div>
								<div className={`${styles.aside__wrapper} lg:basis-1/3 md:basis-5/12 md-max:mt-[40px] sm-max:mt-[35px] no-resize-text`}>
									<div>
										<div className={`ttsubtitle`}>
											Residential Services
										</div>
										<ServicesListAside dataList={ServicesListData} />
									</div>
									<div>
										<div className={`ttsubtitle`}>
											Ask Question
										</div>
										<FormAside />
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

