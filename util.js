import * as core from '@actions/core';
import { createHash } from 'node:crypto';
import { hashElement } from 'folder-hash';
import fs from 'fs-extra';

function getHashFromFolder(folders) {
  core.debug(`folders options: ${folders}`);
  const filesPromises = folders.map((item) => fs.pathExists(item));
  // filter exist path
  return Promise.all(filesPromises).then((exists) => {
    folders = folders.filter((_, index) => {
      return exists[index];
    });
    core.debug(`valid folders ${folders}`);
    if (folders && folders.length > 0) {
      const promises = [];
      folders.forEach((folder) => {
        promises.push(hashElement(folder));
      });
      return Promise.all(promises).then((data) => {
        core.debug(`folders hash ${data}`);
        const shaSum = createHash('sha1');
        shaSum.update(data.map(({ hash }) => hash).join(','));
        return shaSum.digest('hex');
      });
    } else {
      core.info('folders are not exists, set hash to empty');
      return '';
    }
  });
}
export { getHashFromFolder };
