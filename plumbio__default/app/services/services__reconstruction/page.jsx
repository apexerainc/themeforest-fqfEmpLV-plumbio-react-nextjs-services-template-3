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
import imageLayout from '../../../public/images/services/services_img03.jpg';

const ReconstructionServicesListData = [
	{ id: 1, text: `Complete Property Reconstruction` },
	{ id: 2, text: `Structural Repairs` },
	{ id: 3, text: `Drywall & Painting` },
	{ id: 4, text: `Flooring Replacement` },
	{ id: 5, text: `Kitchen & Bathroom Remodeling` },
	{ id: 6, text: `Roofing & Exterior Work` },
	{ id: 7, text: `Custom Carpentry` },
	{ id: 8, text: `Final Finishes & Details` },
];

const dataReconstructionServicesInclude = [
	{
		id: 1,
		title: 'Complete Reconstruction:',
		text: 'After water, fire, or mold damage, reconstruction is often necessary to restore your property. We handle everything from minor repairs to complete rebuilds, ensuring your property is restored to its original condition or better.',
	},
	{
		id: 2,
		title: 'Structural Repairs:',
		text: 'Damage can compromise the structural integrity of your property. Our experienced contractors assess and repair foundations, framing, load-bearing walls, and other structural elements to ensure safety and stability.',
	},
	{
		id: 3,
		title: 'Interior Restoration:',
		text: 'From drywall installation and painting to flooring and custom finishes, we restore every detail of your interior spaces. Our craftsmen take pride in delivering quality workmanship that meets or exceeds original specifications.',
	},
	{
		id: 4,
		title: 'Turnkey Solutions:',
		text: "We provide complete turnkey reconstruction services, managing every aspect from permits and planning to final walk-through. This single-source approach saves time, reduces stress, and ensures consistent quality throughout the project.",
	},
];

//Page Layout
export default function ServicesReconstruction() {
	return (
		<>
				<PageTitle dataTitle="Reconstruction Services" />
				<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
							<div className="md:flex md:gap-[30px] lg:gap-[60px]">
								<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
									<SectionTitle
										dataSubtitle="reconstruction services"
										dataTitle="Expert Property Reconstruction After Damage"
										dataMaxWidth="630px"
									/>
									<div className="leading-none">
										<Image
											src={imageLayout}
											width={735}
											height={511}
											quality={0}
											alt='reconstruction services'
											loading={`eager`}
										/>
									</div>
									<p className={`${styles.indent__top2}`}>
										When disaster strikes, reconstruction is the final step in returning your property to normal. Our experienced reconstruction team works seamlessly with our restoration services to provide complete turnkey solutions. Whether you need minor repairs or complete rebuilding, we have the expertise and resources to handle projects of any size. We work closely with insurance companies, maintain strict quality standards, and complete projects on time and within budget.
									</p>
									<div className="sm:flex sm:gap-[30px] mt-[20px]">
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Residential Reconstruction</a></li>
												<li><a href="#">Commercial Reconstruction</a></li>
												<li><a href="#">Fire Damage Rebuild</a></li>
												<li><a href="#">Water Damage Rebuild</a></li>
												<li><a href="#">Storm Damage Repair</a></li>
												<li><a href="#">Additions & Expansions</a></li>
											</ul>
										</div>
										<div className="sm:basis-1/2">
											<ul className="list__type1">
												<li><a href="#">Kitchen Reconstruction</a></li>
												<li><a href="#">Bathroom Reconstruction</a></li>
												<li><a href="#">Basement Finishing</a></li>
												<li><a href="#">Roofing Services</a></li>
												<li><a href="#">Exterior Restoration</a></li>
												<li><a href="#">Custom Remodeling</a></li>
											</ul>
										</div>
									</div>
									<h4 className="ttsubtitle ttsubtitle__top">Our Reconstruction Services include:</h4>
									<ListWithTitle
										dataLayout={dataReconstructionServicesInclude}
										dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
									/>
									<h5 className="ttsubtitle ttsubtitle__top">Seamless Restoration to Reconstruction</h5>
									<p>
										One of the major advantages of working with Water Damage Repairs and Restoration Pros - Doylestown is our ability to handle both restoration and reconstruction. This eliminates coordination issues between multiple contractors and ensures a smooth transition from emergency response to final completion.
									</p>
									<p className="indent__top">
										Our reconstruction team includes licensed contractors, skilled carpenters, electricians, and plumbers who work together to deliver exceptional results. We maintain open communication throughout the project and ensure you&apos;re satisfied with every detail before we consider the job complete.
									</p>
									<PromoLayout
										dataText="Ready to rebuild after disaster? Contact us today to discuss your reconstruction needs and get a detailed project estimate."
										dataScrImg="../images/services/promo01-img01.png"
										dataScrImg2="../images/services/promo01-img01.webp"
									/>
								</div>
								<div className={`${styles.aside__wrapper} lg:basis-1/3 md:basis-5/12 md-max:mt-[40px] sm-max:mt-[35px] no-resize-text`}>
									<div>
										<div className={`ttsubtitle`}>
											Reconstruction Services
										</div>
										<div className={`${styles.aside__content}`}>
											<ServicesListAside dataList={ReconstructionServicesListData} />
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
										dataTitle="Book Reconstruction Services!"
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
