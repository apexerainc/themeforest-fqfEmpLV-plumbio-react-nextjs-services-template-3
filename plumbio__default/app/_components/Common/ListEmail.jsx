import styles from './ListEmail.module.css';
const imgData = [
	{
		id: 1,
		title: 'Service Requests',
		text:'info@rescuerestoration.com',
	},
	{
		id: 2,
		title: 'Emergency Service',
		text:'info@rescuerestoration.com',
	},
	{
		id: 3,
		title: 'General Inquiries',
		text:'info@rescuerestoration.com',
	},
];
const ListEmail = (props) => {
	return (
	  <>
		<ul className={`${styles.list__email} mt-[25px]`}>
			{imgData.map(({ id, title, text }) => (
				<li key={id}>
					<i className="icon-646094"></i>
					<strong>{title}:</strong>
					<a href={`mailto:${text}`} target="_blank" rel="noreferrer noopener">{text}</a>
				</li>
			))}
		</ul>
	  </>
	);
  }
  export default ListEmail;