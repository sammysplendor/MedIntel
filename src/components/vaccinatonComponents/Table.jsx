import useVaccination from "../../hooks/useVaccination";
import { immunizationOptions } from "../../utils/indicators";

const Table = (selectedCountryCode, selectedImmunization) => {
  const { data } = useVaccination(selectedCountryCode, selectedImmunization);

  const selectedImmunizationOption = immunizationOptions.find(
    (immunization) => immunization.code === selectedImmunization,
  );

  return (
    <section>
      {data.length > 0 && (
        <table className="w-full border-collapse border border-border mt-6">
          <thead>
            <tr className="bg-surface">
              <th className="border border-border p-3 text-left">Year</th>

              <th className="border border-border p-3 text-left">Coverage</th>
            </tr>
          </thead>

          <tbody>
            {data.map((record) => (
              <tr key={record.date}>
                <td className="border border-border p-3">{record.date}</td>

                <td className="border border-border p-3">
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
