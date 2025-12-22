import SectionTitle from '../Common/SectionTitle';
import styles from "./TabsPrice.module.css"
const tableData = [
	{
		id: 1,
		title: 'Water Damage Assessment',
		value: '$200-$500*',
	},
	{
		id: 2,
		title: 'Emergency Water Extraction',
		value: '$500-$1,500*',
	},
	{
		id: 3,
		title: 'Structural Drying Package',
		value: '$1,000-$3,000*',
	},
	{
		id: 4,
		title: 'Mold Remediation',
		value: '$500-$2,500*',
	},
	{
		id: 5,
		title: 'Basement Flood Cleanup',
		value: '$1,500-$4,000*',
	},
	{
		id: 6,
		title: 'Sewage Backup Cleanup',
		value: '$1,000-$3,500*',
	},
	{
		id: 7,
		title: 'Complete Restoration',
		value: '$3,000-$10,000*',
	},
	{
		id: 8,
		title: 'Content Recovery',
		value: '$500-$2,000*',
	},
  ];
const TabsPrice__item2 = () => {	
	return (		
		<>	
			<div className="md:flex gap-[30px]">
				<div className="md:basis-1/2">
					<SectionTitle
						dataSubtitle="our pricelist"
						dataTitle="Fixed Rate Plumbing"
						dataAddClass="blocktitle__topNone"						
					/>
					<p>
					For larger plumbing jobs, providing a fixed price quotation gives our customers peace of mind and removes the uncertainty of not knowing what the bill will be. It also allows the customer to compare quotes from other plumbing companies.
					</p>
					<ul className="list__type1 mt-[30px]">
						<li>Hot water service replacement</li>
						<li>Bathroom, kitchen and laundry renovations</li>
						<li>Renewal of sewer drainage pipe</li>
						<li>Renewal of hot and cold water pipes</li>
					</ul>
				</div>
				<div className="md:basis-1/2 md-max:mt-[40px] sm-max:mt-[35px]">
					<table className={styles.table__price}>
						<tbody>
							{tableData.map(({ id, title, value }) => (
								<tr key={id}>
									<td>{title}</td>
									<td>{value}</td>
								</tr>
							))}							
						</tbody>
					</table>
					<div className={styles.table__notes}>* Do take note that there may be additional charges for supplies and equipment.</div>
				</div>
			</div>
		</>
	)
};
export default TabsPrice__item2;