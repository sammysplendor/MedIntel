import { immunizationOptions } from "../../utils/indicators";

const Table = ({ data, selectedImmunization }) => {
  const selectedImmunizationOption = immunizationOptions.find(
    (immunization) => immunization.code === selectedImmunization,
  );

  return (
    <section className="mt-8">
      <h4>Historical Coverage:</h4>
      {data.length > 0 && (
        <table className="w-full border-collapse border border-border mt-6">
          <thead>
            <tr className="bg-surface">
              <th className="border border-border p-3 text-left text-3xl text-text-primary">
                Year
              </th>

              <th className="border border-border p-3 text-left text-3xl text-text-primary">
                Coverage
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map((record) => (
              <tr key={record.date}>
                <td className="border border-border p-3 text-text-primary text-[1.4rem]">
                  {record.date}
                </td>

                <td className="border border-border p-3 text-text-primary text-[1.4rem]">
                  {record.value !== null
                    ? `${record.value}${selectedImmunizationOption.unit}`
                    : "No data"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
};

export default Table;
