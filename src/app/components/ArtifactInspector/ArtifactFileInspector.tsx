/**
 *
 * Files of one artifact version
 *
 */
import React, { memo, useRef } from 'react';
import { Classes, Dialog, HTMLTable } from '@blueprintjs/core';
import { ArtifactFile } from 'types/ArtifactFile';
import { ArtifactVersion } from 'types/ArtifactVersion';
import { CopyButton } from 'app/components/common/CopyButton';

/**
 * The object key of a file with a storage path override
 * (`<folder>/<storage_path>`). Files without one are stored at the path
 * derived from their URI; that key is worked out by the collector, so it isn't
 * repeated here.
 */
const StoredAs = ({
  file,
  processor,
}: {
  file: ArtifactFile;
  processor: string;
}) => {
  if (!file.storage_path) {
    return <span className={Classes.TEXT_MUTED}>Path from source URI</span>;
  }
  const key = `${file.folder || processor}/${file.storage_path}`;
  return (
    <>
      {key} <CopyButton value={key} label="storage key" />
    </>
  );
};

interface Props {
  artifactId: string;
  processor: string;
  version?: ArtifactVersion | null;
  onClose: () => void;
}

export const ArtifactFileInspector = memo(
  ({ artifactId, processor, version, onClose }: Props) => {
    // Keep content while the dialog animates closed.
    const last = useRef<ArtifactVersion | null>(null);
    if (version) {
      last.current = version;
    }
    const shown = version ?? last.current;
    const files = Object.entries(shown?.files ?? {});

    return (
      <Dialog
        className="files-dialog"
        isOpen={!!version}
        onClose={onClose}
        icon="folder-open"
        title={shown ? `${artifactId} ${shown.version}` : ''}
      >
        <div className={Classes.DIALOG_BODY}>
          <HTMLTable className="files-table" compact striped bordered>
            <thead>
              <tr>
                <th>Type</th>
                <th>Source URI</th>
                <th>Storage folder</th>
                <th>Stored as</th>
              </tr>
            </thead>
            <tbody>
              {files.map(([type, file]) => (
                <tr key={type}>
                  <td>{type}</td>
                  <td style={{ overflowWrap: 'anywhere' }}>
                    <a href={file.uri} target="_blank" rel="noreferrer">
                      {file.uri}
                    </a>{' '}
                    <CopyButton value={file.uri} label="URI" />
                  </td>
                  <td>
                    {file.folder === '' ? (
                      <>
                        {processor}{' '}
                        <span className={Classes.TEXT_MUTED}>(default)</span>
                      </>
                    ) : (
                      file.folder
                    )}
                  </td>
                  <td style={{ overflowWrap: 'anywhere' }}>
                    <StoredAs file={file} processor={processor} />
                  </td>
                </tr>
              ))}
            </tbody>
          </HTMLTable>
        </div>
      </Dialog>
    );
  },
);
