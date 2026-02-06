/**
 * @param {Object} props
 * @param {string} props.title
 * @param {string|number} props.value
 */
function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded shadow p-6">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-3xl font-bold">{value}</h2>
    </div>
  );
}

export default StatCard;
