const globalWatch = ['lib', 'config', '.env', 'database/db.js', 'database/schema.sql', 'database/migrations/*.sql'];
module.exports = {
    apps: [
        {
            name: 'oc-web',
            script: './apps/web/index.js',
            args: 'run webserver',
            cwd: './',
            watch: [...globalWatch, 'apps/web/index.js', 'apps/web/routes'],
            max_memory_restart: '1G'
        },
        {
            name: 'oc-updater',
            script: './apps/updater/index.js',
            args: 'run updater',
            cwd: './',
            watch: [...globalWatch, 'apps/updater']
        }
    ]
};
