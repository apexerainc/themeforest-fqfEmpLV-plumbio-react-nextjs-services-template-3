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

export default function ServicesCommercial() {
	return (
		<>
		<PageTitle dataTitle="Fire Damage Restoration" />
		<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent ">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px] no-resize-text">
							<div className="lg:basis-2/3 md:basis-7/12">
								<SectionTitle
									dataSubtitle="fire damage restoration"
									dataTitle="Professional Fire Damage Restoration Services"
									dataMaxWidth="630px"
								/>
									<div className="leading-none">
										<Image
											src="/images/services/services_img01.jpg"
											width={735}
											height={511}
											quality={0}
											loading={`eager`}
											alt='commercial services'
										/>
									</div>
								<p className={`${styles.indent__top2}`}>
									Fire damage can be devastating to both residential and commercial properties. The aftermath of a fire requires immediate professional attention to prevent further damage from smoke, soot, and water used to extinguish the flames. Our certified fire damage restoration team provides comprehensive services to restore your property to its pre-fire condition. We work with property managers, business owners, and homeowners to ensure a complete restoration process.
								</p>
								<h4 className="ttsubtitle ttsubtitle__top">Comprehensive Fire Damage Restoration</h4>
								<p>
								From initial assessment to final restoration, we handle all aspects of fire damage cleanup. Our certified technicians use specialized equipment and techniques to remove smoke, soot, and odors, and restore both the structure and contents of your property. We serve all types of properties including residential homes, commercial buildings, and industrial facilities.
								</p>
								<h4 className="ttsubtitle ttsubtitle__top">Our Fire Damage Restoration Services Include:</h4>
								<p>
									Our experienced team provides complete fire damage restoration services. We understand that every fire is different, and we tailor our approach to your specific situation. Our services include:
								</p>
									<ListWithTitle
										dataLayout={dataServicesInclude}
										dataAddClass="grid md-max:gap-[16px] md:gap-[16px] indent__top"
									/>
								<PromoLayout
									dataText="Contact us today for a free estimate on fire damage restoration. We're available 24/7 for emergency response!"
									dataScrImg="../images/services/promo01-img01.png"
									dataScrImg2="../images/services/promo01-img01.webp"
								/>
								</div>
							<div className={`${styles.aside__wrapper} lg:basis-1/3 md:basis-5/12 md-max:mt-[40px] sm-max:mt-[35px] no-resize-text`}>
								<div>
									<div className={`ttsubtitle`}>
										Fire Damage Services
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
									dataTitle="Emergency Response Available!"
									dataText="Get a Free, No-Obligation Estimate Today"
									dataTelefon="(985) 718-5243"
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

