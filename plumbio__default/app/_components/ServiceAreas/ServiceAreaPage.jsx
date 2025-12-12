import SectionTitle from '../Common/SectionTitle';
import ListWithTitle from '../Common/ListWithTitle';
import PromoFullWidth from '../Common/PromoFullWidth';
import styles from './ServiceAreaPage.module.css';

const ServiceAreaPage = ({ areaData }) => {
	if (!areaData) return null;

	const servicesList = areaData.services.map((service, index) => ({
		id: index + 1,
		title: service,
		text: `Professional ${service.toLowerCase()} services in ${areaData.name}, ${areaData.parish || 'Louisiana'}.`
	}));

	return (
		<>
			<div className="section__indent">
				<div className="container container__fluid-lg">
					<SectionTitle
						dataSubtitle={`water damage restoration in ${areaData.name}`}
						dataTitle={`Water Damage Restoration Services in ${areaData.name}, ${areaData.parish || 'Louisiana'}`}
						dataTextUnder="Service Area"
						dataText={areaData.description}
						dataAddClass="text-center"
						dataMaxWidth="800px"
					/>
				</div>
			</div>
			<div className="section__indent">
				<div className="container container__fluid-lg">
					<SectionTitle
						dataSubtitle="our services"
						dataTitle={`Water Damage Services We Provide in ${areaData.name}`}
						dataAddClass="text-center"
						dataMaxWidth="700px"
					/>
					<div className="mb-[26px]">
						<ListWithTitle
							dataLayout={servicesList}
							dataAddClass="grid md-max:gap-[16px] md:gap-[30px] md:grid-cols-2"
						/>
					</div>
				</div>
			</div>
			<div className="section__inner">
				<PromoFullWidth
					dataIcon="icon-3410263"
					dataTitle={`Emergency Water Damage Service in ${areaData.name} \n 24 Hours 7 Days a Week`}
					dataText={`Fast water extraction and drying services from certified water damage restoration professionals. Call (985) 718-5243 for immediate assistance.`}
					dataBgSrc="/images/bg-02.jpg"
					dataMaxWidth="815"
					dataAddClass="fullwidthPromo__inner_box"
				/>
			</div>
		</>
	);
};

export default ServiceAreaPage;

