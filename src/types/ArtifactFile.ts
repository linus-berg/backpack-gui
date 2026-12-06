export interface ArtifactFile {
  uri: string;
  folder: string;
  /**
   * Where the file is stored within its folder instead of the path derived
   * from `uri`, e.g. `repo.maven.org/file.txt` for a file downloaded from a
   * mirror. Absent, null or empty when the file has no override.
   */
  storage_path?: string | null;
}
