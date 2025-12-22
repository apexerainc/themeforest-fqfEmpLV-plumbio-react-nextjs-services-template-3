//Import Sections
import PageTitle from "../_components/Common/PageTitle";
import SectionTitle from '../_components/Common/SectionTitle';
import Link from 'next/link';

const serviceAreas = [
	{
		id: 1,
		name: 'Doylestown',
		zip: '18901, 18902',
		description: 'Water damage restoration, fire damage repair, and mold remediation services in Doylestown borough and township.',
		link: '/service-areas/doylestown'
	},
	{
		id: 2,
		name: 'New Britain',
		zip: '18901',
		description: 'Emergency water extraction and restoration services for New Britain and surrounding communities.',
		link: '/service-areas/new-britain'
	},
	{
		id: 3,
		name: 'Buckingham',
		zip: '18912',
		description: 'Complete water damage restoration and mold remediation for Buckingham Township residents.',
		link: '/service-areas/buckingham'
	},
	{
		id: 4,
		name: 'Plumstead',
		zip: '18949',
		description: 'Expert water damage services for Plumstead homes and businesses throughout Bucks County.',
		link: '/service-areas/plumstead'
	},
	{
		id: 5,
		name: 'Chalfont',
		zip: '18914',
		description: 'Professional water damage restoration and emergency services for Chalfont Borough properties.',
		link: '/service-areas/chalfont'
	},
	{
		id: 6,
		name: 'Warrington',
		zip: '18976',
		description: 'Expert water damage restoration services for Warrington Township homes and businesses.',
		link: '/service-areas/warrington'
	},
	{
		id: 7,
		name: 'Dublin',
		zip: '18917',
		description: 'Comprehensive water damage restoration and mold remediation for Dublin Borough residents.',
		link: '/service-areas/dublin'
	},
	{
		id: 8,
		name: 'Furlong',
		zip: '18925',
		description: 'Water damage restoration and emergency services for Furlong and Doylestown Township.',
		link: '/service-areas/furlong'
	},
	{
		id: 9,
		name: 'Pipersville',
		zip: '18947',
		description: 'Professional water damage services for Pipersville and Bedminster Township properties.',
		link: '/service-areas/pipersville'
	},
	{
		id: 10,
		name: 'Warminster',
		zip: '18974',
		description: 'Expert water damage restoration and emergency services for Warminster Township.',
		link: '/service-areas/warminster'
	},
	{
		id: 11,
		name: 'Jamison',
		zip: '18929',
		description: 'Complete water damage restoration services for Jamison and Warrington Township.',
		link: '/service-areas/jamison'
	},
];

export default function ServiceAreas() {
	return (
		<>
			<PageTitle dataTitle="Service Areas" />
			<main id="tt-pageContent" className="overflow-hidden">
				<div className="section__indent">
					<div className="container container__fluid-lg">
						<SectionTitle
							dataSubtitle="where we serve"
							dataTitle="Water Damage Restoration Throughout Bucks County"
							dataText="We provide 24/7 emergency water damage restoration, fire damage repair, mold remediation, and reconstruction services throughout Doylestown and Bucks County."
							dataAddClass="text-center"
							dataMaxWidth="800px"
						/>
						
						<div className="grid md:grid-cols-2 gap-[30px] mt-[40px]">
							{serviceAreas.map((area) => (
								<div key={area.id} className="bg-white p-[30px] shadow-md rounded-lg hover:shadow-lg transition-shadow">
									<h3 className="text-2xl font-bold mb-2">
										<Link href={area.link} className="text-blue-600 hover:text-blue-800">
											{area.name}
										</Link>
									</h3>
									<p className="text-gray-600 mb-3">ZIP: {area.zip}</p>
									<p className="text-gray-700">{area.description}</p>
									<Link 
										href={area.link}
										className="inline-block mt-4 text-blue-600 hover:text-blue-800 font-semibold"
									>
										Learn More →
									</Link>
								</div>
							))}
						</div>

						<div className="mt-[60px] bg-blue-50 p-[40px] rounded-lg">
							<h3 className="text-2xl font-bold mb-4 text-center">Serving All of Bucks County</h3>
							<p className="text-center text-gray-700 mb-6">
								We provide comprehensive water damage restoration services throughout Bucks County, PA. 
								If you don&apos;t see your area listed above, don&apos;t worry - we serve the entire region!
							</p>
							<div className="grid md:grid-cols-3 gap-4 text-center">
								<div>
									<h4 className="font-bold mb-2">Central Bucks</h4>
									<ul className="text-gray-700 space-y-1">
										<li>Doylestown</li>
										<li>Chalfont</li>
										<li>New Britain</li>
										<li>Dublin</li>
									</ul>
								</div>
								<div>
									<h4 className="font-bold mb-2">Upper Bucks</h4>
									<ul className="text-gray-700 space-y-1">
										<li>Buckingham</li>
										<li>Plumstead</li>
										<li>Furlong</li>
										<li>Pipersville</li>
									</ul>
								</div>
								<div>
									<h4 className="font-bold mb-2">Lower Bucks</h4>
									<ul className="text-gray-700 space-y-1">
										<li>Warrington</li>
										<li>Warminster</li>
										<li>Jamison</li>
										<li>Furlong</li>
									</ul>
								</div>
							</div>
							<div className="text-center mt-8">
								<Link 
									href="/contact-us"
									className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
								>
									Contact Us for Service
								</Link>
							</div>
						</div>
					</div>
				</div>
			</main>
		</>
	)
}
