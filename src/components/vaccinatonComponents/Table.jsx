import { immunizationOptions } from "../../utils/indicators";

const Table = ({ data, selectedImmunization }) => {
  const selectedImmunizationOption = immunizationOptions.find(
    (immunization) => immunization.code === selectedImmunization,
  );

  return (
    <section className="mt-8">
      <h4>Historical Coverage:</h4>
      {data.length > 0 && (
        <div className="overflow-x-auto mt-6">
          <table className="w-full min-w-[36rem] border-collapse border border-border">
            <thead>
              <tr className="bg-surface">
                <th className="border border-border p-3 text-left text-lg sm:text-xl text-text-primary">
                  Year
                </th>

                <th className="border border-border p-3 text-left text-lg sm:text-xl text-text-primary">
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
        </div>
      )}
    </section>
  );
};

export default Table;
