import { notFound } from 'next/navigation';
import PageTitle from '../../_components/Common/PageTitle';
import ServiceAreaPage from '../../_components/ServiceAreas/ServiceAreaPage';
import { getServiceAreaBySlug, serviceAreasData } from '../../_components/ServiceAreas/ServiceAreasData';

export function generateStaticParams() {
	return serviceAreasData.map((area) => ({
		location: area.slug,
	}));
}

export async function generateMetadata({ params }) {
	const areaData = getServiceAreaBySlug(params.location);
	
	if (!areaData) {
		return {
			title: 'Service Area Not Found - Rescue Restoration',
		};
	}

	return {
		title: `Water Damage Restoration in ${areaData.name}, ${areaData.parish || 'Louisiana'} - Rescue Restoration`,
		description: areaData.description,
	};
}

export default function ServiceAreaLocation({ params }) {
	const areaData = getServiceAreaBySlug(params.location);

	if (!areaData) {
		notFound();
	}

	return (
		<>
			<PageTitle dataTitle={`Water Damage Restoration in ${areaData.name}`} />
			<main id="tt-pageContent" className="overflow-hidden">
				<ServiceAreaPage areaData={areaData} />
			</main>
		</>
	);
}

