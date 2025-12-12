export const serviceAreasData = [
	// Parishes
	{
		id: 1,
		slug: 'st-tammany-parish',
		name: 'St. Tammany Parish',
		type: 'parish',
		description: 'Professional water damage restoration services throughout St. Tammany Parish, Louisiana. We serve all communities including Slidell, Mandeville, Covington, and surrounding areas.',
		services: [
			'24/7 Emergency Water Extraction',
			'Flood Damage Restoration',
			'Structural Drying & Dehumidification',
			'Mold Prevention & Remediation',
			'Content Restoration',
			'Insurance Claim Assistance'
		]
	},
	{
		id: 2,
		slug: 'tangipahoa-parish',
		name: 'Tangipahoa Parish',
		type: 'parish',
		description: 'Expert water damage restoration in Tangipahoa Parish, LA. Serving Hammond, Ponchatoula, and all surrounding communities with fast emergency response.',
		services: [
			'Emergency Water Removal',
			'Residential Water Damage Restoration',
			'Commercial Water Damage Services',
			'Complete Property Drying',
			'Mold Prevention',
			'Insurance Coordination'
		]
	},
	{
		id: 3,
		slug: 'washington-parish',
		name: 'Washington Parish',
		type: 'parish',
		description: 'Trusted water damage restoration services in Washington Parish, Louisiana. Fast response times and professional restoration for homes and businesses.',
		services: [
			'Water Extraction Services',
			'Flood Damage Cleanup',
			'Structural Drying',
			'Content Cleaning & Restoration',
			'Mold Remediation',
			'24/7 Emergency Response'
		]
	},
	// Cities
	{
		id: 4,
		slug: 'slidell',
		name: 'Slidell',
		type: 'city',
		parish: 'St. Tammany Parish',
		description: 'Local water damage restoration experts in Slidell, LA. We provide 24/7 emergency water extraction, drying, and complete restoration services for residential and commercial properties.',
		services: [
			'24/7 Emergency Water Extraction in Slidell',
			'Burst Pipe Water Damage Restoration',
			'Flood Damage Cleanup',
			'Structural Drying & Dehumidification',
			'Mold Prevention & Removal',
			'Content Restoration',
			'Insurance Claim Help'
		]
	},
	{
		id: 5,
		slug: 'mandeville',
		name: 'Mandeville',
		type: 'city',
		parish: 'St. Tammany Parish',
		description: 'Professional water damage restoration in Mandeville, LA. Fast emergency response to extract water, dry your property, and restore your home or business.',
		services: [
			'Emergency Water Removal in Mandeville',
			'Residential Water Damage Restoration',
			'Commercial Water Damage Services',
			'Complete Property Drying',
			'Mold Prevention Services',
			'Insurance Assistance'
		]
	},
	{
		id: 6,
		slug: 'covington',
		name: 'Covington',
		type: 'city',
		parish: 'St. Tammany Parish',
		description: 'Expert water damage restoration services in Covington, Louisiana. We respond quickly to water emergencies and provide comprehensive restoration.',
		services: [
			'Water Extraction in Covington',
			'Flood Damage Restoration',
			'Structural Drying Services',
			'Mold Remediation',
			'Content Cleaning',
			'24/7 Emergency Response'
		]
	},
	{
		id: 7,
		slug: 'pearl-river',
		name: 'Pearl River',
		type: 'city',
		parish: 'St. Tammany Parish',
		description: 'Trusted water damage restoration in Pearl River, LA. Fast emergency response and professional restoration services for your home or business.',
		services: [
			'Emergency Water Removal',
			'Water Damage Restoration',
			'Property Drying Services',
			'Mold Prevention',
			'Content Restoration',
			'Insurance Claims'
		]
	},
	{
		id: 8,
		slug: 'lacombe',
		name: 'Lacombe',
		type: 'city',
		parish: 'St. Tammany Parish',
		description: 'Professional water damage restoration in Lacombe, Louisiana. We provide fast emergency response and complete restoration services.',
		services: [
			'Water Extraction Services',
			'Flood Damage Cleanup',
			'Structural Drying',
			'Mold Remediation',
			'Content Cleaning',
			'24/7 Emergency Response'
		]
	},
	{
		id: 9,
		slug: 'hammond',
		name: 'Hammond',
		type: 'city',
		parish: 'Tangipahoa Parish',
		description: 'Expert water damage restoration in Hammond, LA. Serving residential and commercial properties with 24/7 emergency water extraction and drying services.',
		services: [
			'Emergency Water Removal in Hammond',
			'Residential Water Damage',
			'Commercial Water Damage',
			'Complete Property Drying',
			'Mold Prevention',
			'Insurance Coordination'
		]
	},
	{
		id: 10,
		slug: 'ponchatoula',
		name: 'Ponchatoula',
		type: 'city',
		parish: 'Tangipahoa Parish',
		description: 'Trusted water damage restoration services in Ponchatoula, Louisiana. Fast response times and professional restoration for your property.',
		services: [
			'Water Extraction Services',
			'Flood Damage Restoration',
			'Structural Drying',
			'Content Restoration',
			'Mold Remediation',
			'24/7 Emergency Response'
		]
	}
];

export const getServiceAreaBySlug = (slug) => {
	return serviceAreasData.find(area => area.slug === slug);
};

export const getServiceAreasByType = (type) => {
	return serviceAreasData.filter(area => area.type === type);
};

