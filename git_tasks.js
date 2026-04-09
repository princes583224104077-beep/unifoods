const git = require('isomorphic-git');
const fs = require('fs');
const path = require('path');

const dir = '.';

function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== '.git' && file !== 'node_modules') {
        arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
      }
    } else {
      arrayOfFiles.push(path.relative(dir, fullPath).replace(/\\/g, '/'));
    }
  });

  return arrayOfFiles;
}

async function run() {
    try {
        console.log('Fetching files...');
        const files = getAllFiles(dir);
        console.log(`Found ${files.length} files.`);

        for (const filepath of files) {
            await git.add({ fs, dir, filepath });
            console.log(`Added ${filepath}`);
        }

        console.log('Committing...');
        const sha = await git.commit({
            fs,
            dir,
            author: {
                name: 'Antigravity AI',
                email: 'antigravity@google.com',
            },
            message: 'Initial commit: Push project to GitHub'
        });
        console.log(`Committed with SHA: ${sha}`);

        console.log('Adding remote...');
        try {
            await git.addRemote({
                fs,
                dir,
                remote: 'origin',
                url: 'https://github.com/princes583224104077-beep/unifoods.git'
            });
        } catch (e) {
            console.log('Remote already exists or error adding.');
        }

        console.log('DONE! You now need to push. Standard push requires authentication.');
    } catch (err) {
        console.error(err);
    }
}

run();
