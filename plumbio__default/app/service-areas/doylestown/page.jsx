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

const doylestownServices = [
	{
		id: 1,
		title: 'Emergency Water Extraction:',
		text: 'Emergency water extraction and removal using truck-mounted and portable equipment to quickly remove standing water from your property.',
	},
	{
		id: 2,
		title: 'Structural Drying:',
		text: 'Structural drying with commercial-grade dehumidifiers and air movers to eliminate moisture and prevent secondary damage.',
	},
	{
		id: 3,
		title: 'Moisture Detection & Monitoring:',
		text: 'Moisture detection and monitoring with thermal imaging technology to identify hidden water damage and track drying progress.',
	},
	{
		id: 4,
		title: 'Antimicrobial Treatment:',
		text: 'Antimicrobial treatment to prevent mold and bacterial growth, ensuring your property is safe and healthy.',
	},
	{
		id: 5,
		title: 'Content Restoration:',
		text: 'Content pack-out, cleaning, and restoration services to salvage your personal belongings and business assets.',
	},
	{
		id: 6,
		title: 'Insurance Assistance:',
		text: 'Direct insurance billing and claims assistance to make the restoration process as smooth as possible.',
	},
	{
		id: 7,
		title: 'Complete Reconstruction:',
		text: 'Complete reconstruction and repair services to restore your property to pre-damage condition.',
	},
];

export default function DoylestownServiceArea() {
	return (
		<>
			<PageTitle dataTitle="Water Damage Restoration in Doylestown, PA" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-xl">
						<div className="md:flex md:gap-[30px] lg:gap-[60px]">
							<div className="lg:basis-2/3 md:basis-7/12 no-resize-text">
								<SectionTitle
									dataSubtitle="doylestown, pa"
									dataTitle="24/7 Emergency Water Damage Services for Doylestown and Bucks County"
									dataMaxWidth="730px"
								/>
								<div className="leading-none">
									<Image
										src={imageLayout}
										width={735}
										height={511}
										quality={0}
										alt='Water Damage Restoration in Doylestown'
										loading={`eager`}
									/>
								</div>
								<p className={`${styles.indent__top2}`}>
									When water damage strikes your Doylestown home or business, every minute counts. Standing water and excess moisture can cause permanent structural damage, promote mold growth, and destroy personal belongings within hours. Our IICRC-certified water damage restoration team provides immediate emergency response throughout Doylestown (18901, 18902) and surrounding areas including New Britain, Buckingham, and Plumstead.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Local Doylestown Water Damage Expertise</h4>
								<p>
									As a historic borough with homes dating back to the 1700s, Doylestown properties face unique water damage challenges. Older foundations, aging plumbing systems, and historic architecture require specialized restoration approaches that preserve the character of these cherished homes while eliminating moisture damage.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Common Water Damage Causes in Doylestown</h4>
								<p>
									Doylestown properties frequently experience water damage from basement flooding from the Neshaminy Creek watershed, sump pump failures during heavy storms, and pipe bursts in older homes with outdated plumbing. Our restoration technicians have addressed each of these scenarios countless times and bring proven solutions to every job.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Our Doylestown Water Damage Restoration Services</h4>
								<p>
									We provide comprehensive water damage restoration services to Doylestown residents and businesses:
								</p>
								<ListWithTitle
									dataLayout={doylestownServices}
									dataAddClass="grid md-max:gap-[16px] md:gap-[16px]"
								/>

								<h4 className="ttsubtitle ttsubtitle__top">Fast Emergency Response in Doylestown</h4>
								<p>
									Our Doylestown team provides 24/7 emergency response with typical arrival times under 60 minutes throughout Bucks County. When you call, you&apos;ll speak directly with our dispatch team who can immediately deploy technicians to your location. We understand that water damage doesn&apos;t wait for business hours, which is why our emergency services are available day and night, including weekends and holidays.
								</p>

								<h4 className="ttsubtitle ttsubtitle__top">Serving All of Doylestown and Surrounding Areas</h4>
								<div className="sm:flex sm:gap-[30px] mt-[20px]">
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Doylestown Borough (18901, 18902)</a></li>
											<li><a href="#">Doylestown Township</a></li>
											<li><a href="#">New Britain</a></li>
											<li><a href="#">Buckingham</a></li>
											<li><a href="#">Plumstead</a></li>
											<li><a href="#">Chalfont</a></li>
										</ul>
									</div>
									<div className="sm:basis-1/2">
										<ul className="list__type1">
											<li><a href="#">Warrington</a></li>
											<li><a href="#">Dublin</a></li>
											<li><a href="#">Furlong</a></li>
											<li><a href="#">Pipersville</a></li>
											<li><a href="#">Gardenville</a></li>
											<li><a href="#">All of Bucks County</a></li>
										</ul>
									</div>
								</div>

								<h4 className="ttsubtitle ttsubtitle__top">Why Choose Us for Doylestown Water Damage Restoration?</h4>
								<ul className="list__type1 mt-[20px]">
									<li>IICRC-certified technicians with extensive local experience</li>
									<li>24/7 emergency response with rapid arrival times</li>
									<li>Advanced moisture detection and drying equipment</li>
									<li>Direct insurance billing and claims assistance</li>
									<li>Complete documentation for insurance purposes</li>
									<li>Proven track record in historic home restoration</li>
									<li>Family-owned and operated since serving Bucks County</li>
								</ul>

								<p className="indent__top">
									Don&apos;t let water damage compromise your Doylestown property. Contact Water Damage Repairs and Restoration Pros - Doylestown today for immediate emergency response and expert restoration services. Our team is standing by 24/7 to help you recover from any water damage emergency.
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
