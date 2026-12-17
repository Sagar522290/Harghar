import AdminLayout from "../components/AdminLayout";

export interface FeaturePageProps {
  title: string;
  description: string;
  capabilities: string[];
}

function FeaturePage({ title, description, capabilities }: FeaturePageProps) {
  return (
    <AdminLayout>
      <div className="dashboard-title feature-page-title">
        <div className="dashboard-heading">
          <div className="dashboard-eyebrow">Management</div>
          <h1>{title}</h1>
        </div>
        <span className="feature-status"><i /> Module active</span>
      </div>
      <p className="feature-description">{description}</p>
      <section className="panel feature-panel">
        <div className="panel-title">
          <h2>Planned capabilities</h2>
        </div>
        <ul className="feature-capabilities">
          {capabilities.map((capability) => <li key={capability}>{capability}</li>)}
        </ul>
      </section>
      <p className="feature-note">
        This module is currently in development and will be available in an upcoming release.
      </p>
    </AdminLayout>
  );
}

export default FeaturePage;
