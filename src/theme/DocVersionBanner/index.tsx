import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useDocsVersion} from '@docusaurus/plugin-content-docs/client';

// Plain notice shown on every page of an older guide (replaces the default
// "no longer actively maintained" wording). Says only which app version the
// guide is for and where the current guide is.
export default function DocVersionBanner(): ReactNode {
  const version = useDocsVersion();
  if (!version.banner) {
    return null;
  }
  return (
    <div className="rb-version-banner" role="note">
      <p>
        This is the guide for app {version.label.replace(/^App /, '')}. On app 1.1?{' '}
        <Link to="/docs/welcome">See the current guide</Link>.
      </p>
    </div>
  );
}
