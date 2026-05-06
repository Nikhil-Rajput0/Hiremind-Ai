export default function TemplateModern({ resume = {} }) {
  const toArray = (val) => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    if (typeof val === "string") {
      return val
        .split(/,|\n/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (typeof val === "object") {
      return Object.values(val).flatMap((v) => toArray(v));
    }
    return [String(val)];
  };

  const safeText = (val) => {
    if (val == null) return "";
    if (typeof val === "string") return val;
    if (Array.isArray(val)) return val.join(", ");
    return String(val);
  };

  const renderList = (items) => {
    const arr = toArray(items);
    if (!arr.length) return null;

    return (
      <ul className="list-disc ml-5 text-sm mt-2 space-y-1">
        {arr.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {safeText(item)}
          </li>
        ))}
      </ul>
    );
  };

  const skillsArray = toArray(resume.skills);

  return (
    <div className="font-sans text-[14px] leading-relaxed">
      <div className="border-b pb-4 mb-5">
        <h1 className="text-3xl font-bold tracking-tight pb-2">
          {safeText(resume.name) || "Your Name"}
        </h1>
        <p className="text-gray-700 pt-1">
          {safeText(resume.role) || "Your Role"}
        </p>
      </div>

      {resume.summary && (
        <section className="mb-5">
          <h2 className="text-lg font-semibold border-b pb-1 uppercase tracking-wide">
            Professional Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-800">
            {safeText(resume.summary)}
          </p>
        </section>
      )}

      {skillsArray.length > 0 && (
        <section className="mb-5">
          <h2 className="text-lg font-semibold border-b pb-1 uppercase tracking-wide">
            Skills
          </h2>

          <div className="flex flex-wrap gap-2 mt-2">
            {skillsArray.map((skill, i) => (
              <span
                key={i}
                className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-xs"
              >
                {safeText(skill)}
              </span>
            ))}
          </div>
        </section>
      )}

      {Array.isArray(resume.experience) && resume.experience.length > 0 && (
        <section className="mb-5">
          <h2 className="text-lg font-semibold border-b pb-1 uppercase tracking-wide">
            Experience
          </h2>

          {resume.experience.map((exp, i) => (
            <div key={i} className="mt-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-sm">
                    {safeText(exp.title || exp.role)}{" "}
                    {exp.company && (
                      <span className="text-gray-700">
                        • {safeText(exp.company)}
                      </span>
                    )}
                  </p>
                </div>
                <span className="text-xs text-gray-500 whitespace-nowrap">
                  {safeText(exp.duration)}
                </span>
              </div>

              {renderList([
                ...toArray(exp.responsibilities),
                ...toArray(exp.achievements),
              ])}
            </div>
          ))}
        </section>
      )}

      {Array.isArray(resume.projects) && resume.projects.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold border-b pb-1 uppercase tracking-wide">
            Projects
          </h2>

          {resume.projects.map((proj, i) => {
            const title =
              proj?.title || proj?.["Project Name"] || "Untitled Project";

            const description =
              proj?.description || proj?.["Description"] || "";

            const tech = proj?.techStack || proj?.["Technologies Used"] || [];

            return (
              <div key={i} className="mt-4">
                <p className="font-semibold text-sm pb-2">{safeText(title)}</p>

                {renderList(description)}

                {toArray(tech).length > 0 && (
                  <p className="text-xs text-gray-600 pt-1">
                    <span className="font-medium">Tech:</span>{" "}
                    {toArray(tech).join(", ")}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
