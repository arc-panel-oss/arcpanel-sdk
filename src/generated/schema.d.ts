export interface paths {
    "/access-key-sets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the permission sets a key may give description: The sets the caller may give to a key of `user` (default: the owner     of the calling key): those the owner may have, and, for a key with     sets, only those the calling key holds.
         */
        get: operations["listAccessKeySets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/backups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the backup archives of every user description: Every user's backup archives for an administrator's key, those of the reseller     and its customers for a reseller's key; a user's key answers 403     (`listBackups` covers it). Sorted by user, then name. With     `updated_since`, only the users whose backup archives changed at or after that     time are returned, each with all its backup archives: `meta.as_of` is the next     `updated_since`, `meta.users` every user in scope and     `meta.changed_users` the users returned (E43 B2).
         */
        get: operations["listAllBackups"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cron-jobs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the cron jobs of every user description: Every user's cron jobs for an administrator's key, those of the reseller     and its customers for a reseller's key; a user's key answers 403     (`listCronJobs` covers it). Sorted by user, then id. With     `updated_since`, only the users whose cron jobs changed at or after that     time are returned, each with all its cron jobs: `meta.as_of` is the next     `updated_since`, `meta.users` every user in scope and     `meta.changed_users` the users returned (E43 B2). `meta.timezone` is the     server's time zone.
         */
        get: operations["listAllCronJobs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/databases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the databases of every user description: Every user's databases for an administrator's key, those of the reseller     and its customers for a reseller's key; a user's key answers 403     (`listDatabases` covers it). Sorted by user, then name. With     `updated_since`, only the users whose databases changed at or after that     time are returned, each with all its databases: `meta.as_of` is the next     `updated_since`, `meta.users` every user in scope and     `meta.changed_users` the users returned (E43 B2).
         */
        get: operations["listAllDatabases"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/docker-catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List catalog apps visible to the caller */
        get: operations["listDockerCatalog"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/docker-catalog/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a catalog app manifest */
        get: operations["getDockerCatalogApp"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/malware": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Summarise the malware scan of the users description: One row per user of the principal's tree: open findings by severity,     quarantined files and the newest scan. Administrators and resellers.
         */
        get: operations["getMalwareSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Who am I description: The access key of the request: its owner and role, its permission     sets and the commands they allow (`*` when unrestricted), and the     versions of the panel and of the API. Clients use it to check a     profile (E34 spec D12). `server_id` identifies the server: it stays     the same for every key of the server and changes when the machine is     cloned with a new identity (E43 B1). `key_expires_at` and     `key_allowed_ips` are the restrictions of the calling key.
         */
        get: operations["getMe"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/node-apps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the Node.js apps of every user description: Every user's Node.js apps for an administrator's key, those of the reseller     and its customers for a reseller's key; a user's key answers 403     (`listNodeApps` covers it). Sorted by user, then domain. With     `updated_since`, only the users whose Node.js apps changed at or after that     time are returned, each with all its Node.js apps: `meta.as_of` is the next     `updated_since`, `meta.users` every user in scope and     `meta.changed_users` the users returned (E43 B2). The apps come from     their records: the live state of pm2 (`runtime`, `status`, `online`,     `reason`, `pid`, `cpu`, `memory_mb`, `restarts`, `uptime_seconds`) is     null; getNodeApp and listNodeApps answer it.
         */
        get: operations["listAllNodeApps"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List notifications description: The notifications of the key's owner, newest first, as plain text.
         */
        get: operations["listNotifications"];
        put?: never;
        post?: never;
        /** Delete every notification */
        delete: operations["deleteAllNotifications"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications/acknowledge": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Acknowledge every notification */
        post: operations["acknowledgeAllNotifications"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete a notification */
        delete: operations["deleteNotification"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications/{id}/acknowledge": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Acknowledge a notification */
        post: operations["acknowledgeNotification"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/packages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List packages description: Every package but `system` for an administrator, the packages a     reseller may assign for a reseller.
         */
        get: operations["listPackages"];
        put?: never;
        /** Create a package description: Fields left out take the values of the add form of the panel. A     reseller's package is stored as RESELLER_NAME and may not exceed the     reseller's own limits; the `reseller` settings are an administrator's.     A repeated call answers 409 `E_EXISTS`.
         */
        post: operations["createPackage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/packages/{package}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a package */
        get: operations["getPackage"];
        put?: never;
        post?: never;
        /** Delete a package description: A package with users answers 409 `E_INUSE`; `default` cannot be deleted.
         */
        delete: operations["deletePackage"];
        options?: never;
        head?: never;
        /** Update a package description: The fields left out keep their value; the package is applied to its     users. An administrator renames it with `name`.
         */
        patch: operations["updatePackage"];
        trace?: never;
    };
    "/packages/{package}/copy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Copy a package description: Administrators only; the copy has the reseller, port, Node.js and     Docker settings of the original.
         */
        post: operations["copyPackage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/requests/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Look up a request description: What became of a write, found by its request id: the `X-Request-Id`     of its answer, which is the client's own id when it is valid. A client     whose answer was lost asks here before it tries again (E43 B4). Writes     of access keys are journaled for 7 days without their bodies; reads     and dry runs are not. `state` is `running` for 15 minutes after the     start of a request without an end and `unknown` after that. A key sees     the requests of the keys of its own user, an administrator's key every     request; any other id answers 404. When several requests share the id,     the latest is returned and `meta.duplicates` counts them. Every key may     call it, whatever its permission sets.
         */
        get: operations["getRequest"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Search description: Objects whose name contains `q`, grouped by type in the order users,     web domains, DNS zones, DNS records, mail domains, mail accounts,     databases, cron jobs; at most 50 per type. Types without a match are     left out. Users are found by name, full name or e-mail; the other     objects only for a single word (letters, digits, `.`, `@`, `_`, `-`).
         */
        get: operations["search"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the monthly totals description: Administrators: the totals of the server; resellers: the totals of     their account and their customers; users: 403. Newest first.
         */
        get: operations["listStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/docker": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the Docker engine */
        get: operations["getDockerEngine"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/docker/install": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Install the Docker engine */
        post: operations["installDockerEngine"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/firewall/bans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the banned addresses description: Newest first.
         */
        get: operations["listFirewallBans"];
        put?: never;
        /** Ban an address description: Adds `ip` to the ban list of `chain`. An address banned in that chain     already answers `409 E_EXISTS`.
         */
        post: operations["createFirewallBan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/firewall/bans/{chain}/{ip}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Unban an address description: `ip` is the banned address or network, URL-encoded (`2001%3Adb8%3A%3A7`,     `198.51.100.0%2F24`).
         */
        delete: operations["deleteFirewallBan"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/firewall/ipsets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the IPset lists of the firewall description: Sorted by name.
         */
        get: operations["listFirewallIpsets"];
        put?: never;
        /** Add an IPset list description: A rule uses an active IPv4 list as `source` `ipset:NAME`. A name that     exists answers `409 E_EXISTS`.
         */
        post: operations["createFirewallIpset"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/firewall/ipsets/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete an IPset list */
        delete: operations["deleteFirewallIpset"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/firewall/rules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the firewall rules description: In the order they apply. A rule's id is its position: moving a rule or     deleting one before it changes it.
         */
        get: operations["listFirewallRules"];
        put?: never;
        /** Add a firewall rule description: The rule goes after the last one; its id is that position. A rule     with the same action, protocol, port and source answers `409     E_EXISTS` with `existing`. Comments of the form `arcpanel-port-…`     belong to the port registry and are refused.
         */
        post: operations["createFirewallRule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/firewall/rules/{rule}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a firewall rule description: The id is the rule's position in the rule order.
         */
        get: operations["getFirewallRule"];
        put?: never;
        post?: never;
        /** Delete a firewall rule description: The rules after it move up one position, so their ids drop by one.     The port registry's rules answer `403`.
         */
        delete: operations["deleteFirewallRule"];
        options?: never;
        head?: never;
        /** Update a firewall rule description: Fields left out keep their value; the id (the rule's position) does     not change. The port registry's rules answer `403`.
         */
        patch: operations["updateFirewallRule"];
        trace?: never;
    };
    "/system/firewall/rules/{rule}/move": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Move a firewall rule description: Swaps the rule with the one before it (`up`) or after it (`down`): the     two exchange their ids, which are their positions. Answers the rule     with its new id; `Content-Location` names its new path (not `Location`,     which PHP would turn into a `302` redirect). The port registry's rules     move too.
         */
        post: operations["moveFirewallRule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/firewall/rules/{rule}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a firewall rule description: The id is the rule's position. Nothing runs when the rule is     suspended already. The port registry's rules answer `403`.
         */
        post: operations["suspendFirewallRule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/firewall/rules/{rule}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a firewall rule description: The id is the rule's position. Nothing runs when the rule is active     already. The port registry's rules answer `403`.
         */
        post: operations["unsuspendFirewallRule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/graphs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the server graphs description: Load, memory, network, web, mail, database and other graphs that the     server records.
         */
        get: operations["listGraphs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/graphs/{graph}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the data of a server graph description: The data points of one graph for `period` (default `daily`), with the     names of its series and the unit of their values.
         */
        get: operations["getGraph"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/interfaces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the network interfaces of the server description: The choices of `interface` in createIp.
         */
        get: operations["listInterfaces"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ips": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the IP addresses of the server */
        get: operations["listIps"];
        put?: never;
        /** Add an IP address description: `interface` is one of listInterfaces. An address the server already     has answers `409 E_EXISTS` with `existing`.
         */
        post: operations["createIp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ips/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Refresh the IP addresses description: Runs `v-update-sys-ip`, which reads the addresses of the network     interfaces again, and answers the addresses.
         */
        post: operations["refreshIps"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ips/{ip}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get an IP address */
        get: operations["getIp"];
        put?: never;
        post?: never;
        /** Delete an IP address */
        delete: operations["deleteIp"];
        options?: never;
        head?: never;
        /** Update an IP address description: `owner`, `shared`, `name` and `nat`; fields left out keep their value,     and only a changed field runs its command, in the order of the page.
         */
        patch: operations["updateIp"];
        trace?: never;
    };
    "/system/packages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the system packages description: The catalog of runtimes and tools that administrators install from the     distribution's archive, with their state, version and the web domains     that need them.
         */
        get: operations["listSystemPackages"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/packages/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Install a system package description: Installs the distribution packages of a catalog entry as the system     task. An entry that is installed answers `409 E_EXISTS`, one the     release of the server does not have `422`; another running system     task answers `409 E_INUSE` with `existing`.
         */
        post: operations["installSystemPackage"];
        /** Remove a system package description: Removes an entry that the panel installed, as the system task. An entry     installed by the system, or needed by web domains, answers `403`;     another running system task answers `409 E_INUSE` with `existing`.
         */
        delete: operations["removeSystemPackage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/php/profiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the PHP-FPM profiles */
        get: operations["listPhpProfiles"];
        put?: never;
        /** Create a PHP-FPM profile description: A name in use answers `409 E_EXISTS`; relations the command checks     (spare servers, upload limits) answer `422 E_INVALID`.
         */
        post: operations["createPhpProfile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/php/profiles/{profile}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a PHP-FPM profile */
        get: operations["getPhpProfile"];
        /** Change a PHP-FPM profile description: Rewrites the pool of every web domain on the profile and reloads PHP-FPM;     when a version does not run afterwards, the previous profile comes back     (`500 E_RESTART`).
         */
        put: operations["updatePhpProfile"];
        post?: never;
        /** Delete a PHP-FPM profile description: The `default` profile cannot be deleted (`403`). A profile that web     domains use or packages name answers `409 E_INUSE` unless `force=1`,     which moves the domains to `default` and removes it from the packages.
         */
        delete: operations["deletePhpProfile"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/php/versions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the PHP versions description: Every version of the panel's catalog and every installed one, oldest     first, with its support status, end of life, whether it may be     installed and the web domains that use it.
         */
        get: operations["listPhpVersions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/php/versions/{php}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a PHP version */
        get: operations["getPhpVersion"];
        put?: never;
        /** Install a PHP version description: Installs the version from the PHP repository of the server as the     system task. An installed version answers `409 E_EXISTS`, one at its     end of life `422`, one the repository does not have `404`; another     running system task answers `409 E_INUSE` with `existing`.
         */
        post: operations["installPhpVersion"];
        /** Remove a PHP version description: Removes an installed version with its extensions, as the system task.     The default version and a version that web domains use answer `403`.
         */
        delete: operations["removePhpVersion"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/php/versions/{php}/extensions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the extensions of a PHP version description: The extension catalog entries that apply to the version with their     state for PHP-FPM and the command line, then the modules enabled on     the server that the catalog does not list (`catalog` false).
         */
        get: operations["listPhpExtensions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/php/versions/{php}/extensions/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Install or turn on and off a PHP extension description: `installed: true` installs a catalog extension as the system task     (`202`). `fpm` and `cli` turn the module of an installed extension on     or off for that SAPI; the answer is the extension. Required modules     cannot be turned off (`403`), conflicting ones not on together     (`409 E_INUSE`). A change that stops PHP-FPM is undone.
         */
        put: operations["setPhpExtension"];
        post?: never;
        /** Remove a PHP extension description: Purges the package of a catalog extension as the system task. Required     extensions, modules that ship with PHP and packages that others need     answer `403` or `409`.
         */
        delete: operations["removePhpExtension"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/php/versions/{php}/ini/{sapi}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the php.ini of a PHP version description: The directives of the php.ini form of PHP-FPM (`fpm`) or of the command     line (`cli`) with their value and source; `?raw=1` adds the file.
         */
        get: operations["getPhpIni"];
        /** Replace the php.ini of a PHP version description: The file is validated with the version's PHP first: syntax, the values     of known directives, unknown directives (warnings), a start of PHP and,     for PHP-FPM, `php-fpm -t`. Errors answer `422 E_VALIDATION` with     `fields` keyed by `line:<n>`; warnings are saved and returned as     `findings`. The previous file is kept as a backup and comes back when     PHP-FPM does not run afterwards (`500 E_RESTART`).
         */
        put: operations["replacePhpIni"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Change directives of the php.ini of a PHP version description: Directives of the php.ini form are changed in place (or added to the     `[PHP]` section) and the result is validated and saved as for     `replacePhpIni`.
         */
        patch: operations["updatePhpIniValues"];
        trace?: never;
    };
    "/system/php/versions/{php}/ini/{sapi}/backups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the php.ini backups description: The ten newest earlier versions of the file, newest first.
         */
        get: operations["listPhpIniBackups"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/php/versions/{php}/ini/{sapi}/backups/{backup}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restore a php.ini backup description: The backup is validated and saved as for `replacePhpIni`; the current     file becomes a backup itself.
         */
        post: operations["restorePhpIniBackup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the port registry description: The server range, the firewall, every account with its totals, every     entry, the reserved ports, the sockets that listen in the range and the     reconciliation findings.
         */
        get: operations["getPortRegistry"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports/adopt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Link a firewall rule to its port description: For an `unmanaged-rule` finding: the assigned single port becomes     public through that rule. Answers the port.
         */
        post: operations["adoptPortRule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports/allocate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Allocate ports to a user description: A `range` of the server range, or `count` ports as one block (from the     reseller's pool for a customer of a reseller). Answers the user's ports.
         */
        post: operations["allocatePorts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports/close-rule": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete a firewall rule description: For a `stale-rule` finding: deletes the rule that opens no public port.
         */
        post: operations["closePortRule"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports/range": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the server port range */
        put: operations["setPortRange"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Register a listening port to its account description: For an `orphan-socket` finding: allocates the port to `user` and     reserves it there. Answers the user's ports.
         */
        post: operations["registerPort"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports/repair": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Repair the registry description: Runs `v-check-sys-ports repair` and answers the findings that are left.
         */
        post: operations["repairPorts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports/reserved": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reserve ports of the server description: Keeps a port or a range out of every allocation.
         */
        post: operations["addReservedPorts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/ports/reserved/{range}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete a reservation description: Reservations of the panel's own services (`kind` `system`) stay.
         */
        delete: operations["deleteReservedPorts"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/restart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restart the server description: Reboots the whole server. `confirm_hostname` must be the server's host     name (`meta.hostname` of listServices), otherwise `422`. Answers `204`     once the command accepted the restart; the server then goes down, so     there is no task to follow. Try it with `dry_run` first.
         */
        post: operations["restartServer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/services": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the services of the server description: Every service the panel watches, with its state and usage. `meta`     describes the server: host name, operating system, versions, uptime     and load. The list is not paginated.
         */
        get: operations["listServices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/services/status/{kind}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a status report of the server description: The plain text of one report of the services page: `cpu`, `mem`,     `disk`, `net`, `web`, `dns`, `mail` or `db`.
         */
        get: operations["getServiceStatus"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/services/{service}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read the last lines of a service's journal description: The last `lines` lines (default 100, at most 500) of the systemd     journal of a service that listServices shows, the newest last, for     diagnosis (E43 B5). A service the server does not list answers 404.     The lines may contain addresses and paths: a client that shows them to     others redacts them.
         */
        get: operations["getServiceLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/services/{service}/restart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restart a service description: Restarting `arcpanel` restarts the panel that answers this request.
         */
        post: operations["restartService"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/services/{service}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Start a service */
        post: operations["startService"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/services/{service}/stop": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Stop a service description: The panel's own service (`arcpanel`) is never stopped: `403`.
         */
        post: operations["stopService"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the server settings description: The allow-listed fields of every tab, grouped by tab. Tabs whose     system the server does not run (`dns`, `mail`, `databases`) are left     out. Secrets (the SMTP relay password, the remote backup password,     the restic repository, the panel's private key) answer `\{"set": bool\}`.
         */
        get: operations["getServerSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/settings/databases/hosts/{type}/{host}/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the password of a database host description: The password of `user` on a MySQL host of the server (getServerSettings     `databases.hosts`). The password reaches the command in a file and is     never answered, also not in a dry run.
         */
        put: operations["setDatabaseHostPassword"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/settings/plugins/{plugin}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Install or remove a plugin description: `filemanager`, `web-terminal`, `cgroups`, `quota` or `firewall`, as     the system task (`202` with `sys:ID`). A plugin already in that state     answers `200`.
         */
        put: operations["setPlugin"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/settings/web/php": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set the PHP versions description: `versions` is the full list of PHP versions the server should have:     missing ones are installed, installed ones left out are removed, as     the system task (`202` with `sys:ID`). The default version and     versions that web domains use are never removed: leaving them out     answers `422`. Without a change, the versions answer `200`.
         */
        put: operations["setPhpVersions"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/settings/{tab}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Change the settings of a tab description: The fields of one tab (`general`, `web`, `mail`, `databases`,     `backups`, `ssl`, `security`, `plugins`, `white-label`; `dns` is     read-only), under the names of getServerSettings. Fields left out keep     their value and only a changed value runs its command. A tab whose     system the server does not run answers `404`. `API_SYSTEM`, `API`,     `API_ALLOWED_IP`, `POLICY_SYSTEM_PROTECTED_ADMIN`,     `POLICY_SYSTEM_HIDE_ADMIN`, `POLICY_SYSTEM_HIDE_SERVICES`, `pma_sso`,     `pma_restrict` and the logo answer `403` naming the field; they stay     on the page. Secrets (`relay_password`, `password`, `repo`, `key`) are     accepted and never answered. Answers the tab as getServerSettings     shows it; a change that fails half-way names the steps applied.
         */
        patch: operations["updateServerSettings"];
        trace?: never;
    };
    "/system/tasks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the system tasks description: The current system task and Docker engine task.
         */
        get: operations["listSystemTasks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/updates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the panel packages description: The packages of the panel with their version and whether an update     is available. `meta` holds the update settings (setUpdateSettings).     The list is not paginated.
         */
        get: operations["listUpdates"];
        put?: never;
        /** Update the panel packages description: Updates `package`, or every package without it, as the system task;     the panel may restart while it runs. Another running system task     answers `409 E_INUSE` with `existing`.
         */
        post: operations["runUpdates"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/system/updates/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the update settings description: `auto_update`, `send_email` and `send_log`; fields left out keep their     value, and only a changed value runs its command.
         */
        put: operations["setUpdateSettings"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/tasks/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Show a task */
        get: operations["getTask"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List users description: Every user for an administrator, the customers for a reseller.
         */
        get: operations["listUsers"];
        put?: never;
        /** Create a user description: An administrator creates any user (with `role`, `owner` and     `login_disabled`), a reseller a customer of its own within its plan.     A repeated call answers 409 `E_EXISTS`.
         */
        post: operations["createUser"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a user */
        get: operations["getUser"];
        put?: never;
        post?: never;
        /** Delete a user description: Deletes the account with all its data. A reseller with customers     answers 409 `E_INUSE`.
         */
        delete: operations["deleteUser"];
        options?: never;
        head?: never;
        /** Update a user description: The fields left out keep their value. Name, contact e-mail, language     and `allowed_ips`: users for their own account, administrators and     resellers for those they manage. `nameservers`: administrators and     resellers for their customers, an administrator for itself.     `login_disabled`: administrators, not for themselves. `role`,     `owner`, `shell` and `php_cli`: administrators, never for the root     administrator; `role` and `owner` not for themselves either. A     reseller with customers cannot be demoted, a user becomes a reseller     only with a package that allows customers. A field the caller may not     change answers 403 naming it, before anything runs.
         */
        patch: operations["updateUser"];
        trace?: never;
    };
    "/users/{user}/access-keys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the access keys of a user description: Oldest first, never with their secrets.
         */
        get: operations["listAccessKeys"];
        put?: never;
        /** Create an access key description: `permissions` are sets of `GET /access-key-sets`: a key gives only     sets it holds itself, and only sets the owner may have (sets of role     `user`, every set for the root administrator). An empty list makes a     key that may run every command: only for an administrator's own     account, and only by a key without sets. The answer carries the     secret, once, with `Cache-Control: no-store`; no other answer, log or     dry run shows it. `allowed_ips` and `expires_at` restrict the key for     API v1 and v2 and cannot be changed later: a different restriction     means a new key and the deletion of the old one.
         */
        post: operations["createAccessKey"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/access-keys/{key}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get an access key */
        get: operations["getAccessKey"];
        put?: never;
        post?: never;
        /** Delete an access key description: A key may always delete itself, whatever its permission sets: to     rotate a key, create the new one, then delete the old one with it.     Deleting another key needs a set that allows it.
         */
        delete: operations["deleteAccessKey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-process-presets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the presets of app processes description: With `domain`, each preset says whether its files were found in `cwd`     of that domain and why its runtime is missing.
         */
        get: operations["getAppProcessPresets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-process-task": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the last one-off task of a user's app processes */
        get: operations["getAppProcessTask"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-processes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the app processes of a user */
        get: operations["listAppProcesses"];
        put?: never;
        /** Create an app process */
        post: operations["createAppProcess"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-processes/{domain}/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get an app process */
        get: operations["getAppProcess"];
        put?: never;
        post?: never;
        /** Delete an app process */
        delete: operations["deleteAppProcess"];
        options?: never;
        head?: never;
        /** Update an app process description: Changes the command (with `cwd`) and the limits (`memory_mb` with     `cpus`); a running process is restarted.
         */
        patch: operations["updateAppProcess"];
        trace?: never;
    };
    "/users/{user}/app-processes/{domain}/{name}/env": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the environment of an app process */
        get: operations["getAppProcessEnv"];
        /** Replace the environment of an app process description: An entry without `value` keeps its stored value. Values may reference     secrets as `\{\{secret:NAME\}\}`; a running process is restarted.
         */
        put: operations["setAppProcessEnv"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-processes/{domain}/{name}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read a snapshot of an app process log description: `stream` is `process` (the output of the process and its reloads) or     `task` (the last one-off task of the domain's processes).
         */
        get: operations["getAppProcessLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-processes/{domain}/{name}/reload": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reload an app process description: Runs the reload action of the preset: a command such as     `php artisan octane:reload`, a signal, or a restart.
         */
        post: operations["reloadAppProcess"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-processes/{domain}/{name}/restart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restart an app process */
        post: operations["restartAppProcess"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-processes/{domain}/{name}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Start an app process */
        post: operations["startAppProcess"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-processes/{domain}/{name}/stop": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Stop an app process */
        post: operations["stopAppProcess"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/app-processes/{domain}/{name}/tasks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Start a one-off task of an app process description: Runs `composer-install`, `migrate`, `pip-install`, `bundle-install` or a     `custom` command as the user in the working directory of the process.     One task runs at a time per user; follow it with     `getAppProcessTask` and the `task` log stream.
         */
        post: operations["startAppProcessTask"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/auth-logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the login history of a user description: Newest first, paged like the action log. Not available in demo mode.
         */
        get: operations["listUserAuthLogs"];
        put?: never;
        post?: never;
        /** Clear the login history of a user */
        delete: operations["clearUserAuthLogs"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/backup-exclusions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get backup exclusions of a user */
        get: operations["getBackupExclusions"];
        /** Set backup exclusions of a user description: Send the full object. A type left out of the body keeps its current list.
         */
        put: operations["setBackupExclusions"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/backups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the backup archives of a user description: Newest first. `meta.limit` is the number of archives kept; `meta.incremental`     is whether the package has incremental backups.
         */
        get: operations["listBackups"];
        put?: never;
        /** Create a backup description: Queues a backup of the user. When a backup or restore is already queued,     answers 409 `E_EXISTS` with `existing` set to that task.
         */
        post: operations["createBackup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/backups/{backup}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a backup archive */
        get: operations["getBackup"];
        put?: never;
        post?: never;
        /** Delete a backup archive */
        delete: operations["deleteBackup"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/backups/{backup}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Download a backup archive description: Serves a local archive through nginx. A remote archive is fetched first     and answers 202 with the queue task.
         */
        get: operations["downloadBackup"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/backups/{backup}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restore a backup archive description: Optional `web`, `dns`, `mail`, `db` and `udir` lists and a `cron` flag     restore only those objects. An empty body restores everything.
         */
        post: operations["restoreBackup"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/cron-jobs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the cron jobs of a user description: `meta.timezone` is the server's time zone.
         */
        get: operations["listCronJobs"];
        put?: never;
        /** Create a cron job description: The id is the next one after the highest the user has. A job with the     same schedule and command answers 409 `E_EXISTS` with `existing`.
         */
        post: operations["createCronJob"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/cron-jobs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a cron job */
        get: operations["getCronJob"];
        put?: never;
        post?: never;
        /** Delete a cron job */
        delete: operations["deleteCronJob"];
        options?: never;
        head?: never;
        /** Update a cron job description: The id does not change. Fields left out keep their value.
         */
        patch: operations["updateCronJob"];
        trace?: never;
    };
    "/users/{user}/cron-jobs/{id}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a cron job */
        post: operations["suspendCronJob"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/cron-jobs/{id}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a cron job */
        post: operations["unsuspendCronJob"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/cron-reports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Whether cron mails the output of the user's jobs */
        get: operations["getCronReports"];
        /** Turn cron reports on or off description: Nothing runs when the value is unchanged.
         */
        put: operations["setCronReports"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/databases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the databases of a user */
        get: operations["listDatabases"];
        put?: never;
        /** Create a database description: `name` and `db_user` are the short names. The stored name adds the owner     prefix. A full name the user has answers 409 `E_EXISTS`.
         */
        post: operations["createDatabase"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/databases/{database}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a database */
        get: operations["getDatabase"];
        put?: never;
        post?: never;
        /** Delete a database */
        delete: operations["deleteDatabase"];
        options?: never;
        head?: never;
        /** Change the database user description: `db_user` is the short name.
         */
        patch: operations["updateDatabase"];
        trace?: never;
    };
    "/users/{user}/databases/{database}/dump": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Export a database dump description: Runs `v-dump-database` and serves the `.sql.gz` through nginx (D35).     The dump file is removed about an hour later, as on the Databases page.
         */
        post: operations["dumpDatabase"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/databases/{database}/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the password of a database */
        put: operations["changeDatabasePassword"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/databases/{database}/rebuild": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rebuild a database description: Administrators only.
         */
        post: operations["rebuildDatabase"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/databases/{database}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a database */
        post: operations["suspendDatabase"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/databases/{database}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a database */
        post: operations["unsuspendDatabase"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/dns-zones": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the DNS zones of a user */
        get: operations["listDnsZones"];
        put?: never;
        /** Create a DNS zone description: TTL 14400 and an expiry one year ahead when left out; only values that     differ add a step. A zone the user has answers 409 `E_EXISTS`.
         */
        post: operations["createDnsZone"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a DNS zone */
        get: operations["getDnsZone"];
        put?: never;
        post?: never;
        /** Delete a DNS zone */
        delete: operations["deleteDnsZone"];
        options?: never;
        head?: never;
        /** Update a DNS zone description: The IP address, template, TTL, SOA, expiry and DNSSEC. Fields left out     keep their value.
         */
        patch: operations["updateDnsZone"];
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}/dnssec": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the DNSSEC public key of a zone description: 404 when the zone has no DNSSEC.
         */
        get: operations["getDnsZoneDnssec"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}/rebuild": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rebuild a DNS zone description: Administrators only.
         */
        post: operations["rebuildDnsZone"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}/records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the records of a DNS zone description: `name` and `type` match exactly.
         */
        get: operations["listDnsRecords"];
        put?: never;
        /** Create a DNS record description: The id is the next one after the highest the zone has. A record with     the same name, type, value and priority answers 409 `E_EXISTS` with     `existing`.
         */
        post: operations["createDnsRecord"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}/records/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a DNS record */
        get: operations["getDnsRecord"];
        put?: never;
        post?: never;
        /** Delete a DNS record */
        delete: operations["deleteDnsRecord"];
        options?: never;
        head?: never;
        /** Update a DNS record description: The id does not change.
         */
        patch: operations["updateDnsRecord"];
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}/records/{id}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a DNS record */
        post: operations["suspendDnsRecord"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}/records/{id}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a DNS record */
        post: operations["unsuspendDnsRecord"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a DNS zone description: A suspended zone answers as it is.
         */
        post: operations["suspendDnsZone"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/dns-zones/{domain}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a DNS zone */
        post: operations["unsuspendDnsZone"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the Docker apps of a user */
        get: operations["listDockerApps"];
        put?: never;
        /** Install a Docker app */
        post: operations["createDockerApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a Docker app */
        get: operations["getDockerApp"];
        put?: never;
        post?: never;
        /** Delete a Docker app */
        delete: operations["deleteDockerApp"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}/domain": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the domain of a Docker app */
        put: operations["setDockerAppDomain"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}/env": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the environment of a Docker app */
        get: operations["getDockerAppEnv"];
        /** Replace the environment of a Docker app */
        put: operations["setDockerAppEnv"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}/limits": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the resource limits of a Docker app */
        put: operations["setDockerAppLimits"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read a snapshot of Docker app logs */
        get: operations["getDockerAppLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}/restart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restart a Docker app */
        post: operations["restartDockerApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Start a Docker app */
        post: operations["startDockerApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}/stop": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Stop a Docker app */
        post: operations["stopDockerApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/docker-apps/{name}/tasks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Start a long-running Docker app task */
        post: operations["startDockerAppTask"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List a folder description: The entries of a folder of the user's home directory: folders first,     then by `sort` and `order`. `mime` and `writable` are null in a list     (getFileInfo reads them). Without `limit` the list is complete.
         */
        get: operations["listFiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/chmod": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Change permissions description: Sets the octal `mode` of `paths`. A folder changes alone, or with     `recursive` everything inside it too: folders get `mode` and files     `files_mode` (default `mode`); symbolic links are skipped. The change     stops at the first failure: `error.path` names it and `error.done`     lists the paths changed before. A change longer than 600 seconds     answers `504` from the web server and may leave part of the work     done.
         */
        post: operations["changeFileMode"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/compress": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Compress into a zip archive description: Zips `paths`, entries of one folder, into the new archive `name` in     that folder; an archive that exists answers `409` `E_EXISTS` with     `conflicts`. Symbolic links are stored as links. Answers the     archive's entry. Compressing longer than 600 seconds answers `504`     from the web server and may leave the archive behind.
         */
        post: operations["compressFiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/content": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read a text file description: The content of a regular file of at most 2 MiB (`413` `E_LIMIT`     above) with its SHA-256 `hash`, which saveFile expects back. Bytes     that are not UTF-8 are replaced and `utf8` is false: saving such     content back would change the file.
         */
        get: operations["readFile"];
        /** Save a text file description: Writes `content` over the file at `path`, or creates it when `hash`     is null. `hash` is the hash of the version read: when the file     changed since, nothing is written and the answer is `409` `E_INUSE`;     an existing file with a null `hash` answers `409` `E_EXISTS`. The     file keeps its mode, owner and the line endings sent. Content above     2 MiB answers `413` `E_LIMIT`, a full disk quota `422` `E_LIMIT`, too     little space in the panel's staging folder `507` `E_DISK`.
         */
        put: operations["saveFile"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/copy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Copy files and folders description: Copies `paths` into the folder `destination`. A name that exists     there stops the copy before anything changes, with `409` `E_EXISTS`     and `conflicts`, unless `on_conflict` says otherwise; within its own     folder a copy always gets a free name. The copy stops at the first     failure: `error.path` names it and `error.done` lists the paths     copied before. A copy longer than 600 seconds answers `504` from the     web server and may leave part of the work done.
         */
        post: operations["copyFiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Delete files and folders description: Deletes `paths`, folders with their content; there is no trash. The     delete stops at the first failure: `error.path` names it and     `error.done` lists the paths deleted before. A delete longer than 600     seconds answers `504` from the web server and may leave part of the     work done.
         */
        post: operations["deleteFiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/directories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a folder description: A new folder `name` in the folder `path`; a name that exists answers     `409` `E_EXISTS` with `conflicts`.
         */
        post: operations["createDirectory"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Download files description: Answers the bytes in this request: one file as it is, a folder or     several entries of one folder as a zip (symbolic links stored as     links). The panel prepares the download with `v-add-fs-download` as     the user and arcpanel-nginx sends it (`X-Accel-Redirect`, with range     requests). `inline` shows one image, audio or video file, PDF or plain     text in the browser; SVG is always an attachment. Too little space in     the panel's staging folder answers `507` `E_DISK`. A zip that takes     longer than 600 seconds answers `504` from the web server.
         */
        post: operations["downloadFiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/extract": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Extract an archive description: Unpacks the archive `path` (zip, tar.gz, tgz, tar.bz2, tbz, tar.zst     or 7z) into `destination`, a folder that must not exist yet: the plan     creates it, so nothing is overwritten. An existing `destination`     answers `409` `E_EXISTS` with `conflicts`; single-file `.gz`, `.bz2`     and `.zst` are refused. Answers the new folder's entry. Extracting     longer than 600 seconds answers `504` from the web server and may     leave part of the content behind.
         */
        post: operations["extractArchive"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/info": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a file or folder description: One entry with its MIME type and whether the user may write it.
         */
        get: operations["getFileInfo"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/move": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Move files and folders description: Moves `paths` into the folder `destination`, with the conflict rules     of copyFiles; an entry already in `destination` stays where it is.     The move stops at the first failure: `error.path` names it and     `error.done` lists the paths moved before. A move longer than 600     seconds answers `504` from the web server and may leave part of the     work done.
         */
        post: operations["moveFiles"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/rename": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rename a file or folder description: A new name in the same folder; a name that exists answers `409`     `E_EXISTS` with `conflicts`. Answers the entry at its new path.
         */
        post: operations["renameFile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Search by name description: Entries whose name matches `q` in the folder `path` and below, at     most 500 (`meta.truncated` when there were more). A search that takes     longer than 10 seconds answers `422` `E_LIMIT`: narrow it.
         */
        get: operations["searchFiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/size": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the size of a folder description: The bytes used by a folder and everything in it (`du -sb` as the     user). Counting longer than 30 seconds answers `422` `E_LIMIT`.
         */
        get: operations["getFolderSize"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/touch": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create an empty file description: A new empty file `name` in the folder `path`; a name that exists     answers `409` `E_EXISTS` with `conflicts`.
         */
        post: operations["createFile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/uploads": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Start or resume an upload description: Opens an upload session for one file of `size` bytes in the folder     `path`, or resumes the session of this access key for the same file     (folder, name, size and `modified_at`): `received` lists the chunks     it already holds. Send the file in chunks of `chunk_size` bytes with     uploadChunk, then finishUpload. A session lives 24 hours. Files above     `FILE_MANAGER_UPLOAD_MAX` answer `413` `E_LIMIT`, a full disk quota     `422` `E_LIMIT` (when the server enforces quotas), too little space     in the panel's staging folder `507` `E_DISK`.
         */
        post: operations["startUpload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/uploads/{token}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Cancel an upload description: Ends the session and removes its chunks. Takes no `dry_run`.
         */
        delete: operations["cancelUpload"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/uploads/{token}/finish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Finish an upload description: Assembles the chunks and writes the file as the user, with mode     `0644`, creating the folders of `relative_path`. A file that exists     answers `409` `E_EXISTS` with `conflicts` unless `on_conflict` says     otherwise; with `skip` the upload is dropped and the answer is `200`     with the existing file. All chunks must have arrived (`422`     otherwise). The session ends here, also when the write fails; a full     disk quota answers `422` `E_LIMIT`.
         */
        post: operations["finishUpload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/files/uploads/{token}/{index}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Upload a chunk description: The raw bytes of chunk `index` (from 0) as the request body     (`application/octet-stream`): exactly `chunk_size` bytes, the last     chunk the rest of the file. A chunk sent again replaces the one     stored. Chunks have their own rate limit of 600 requests a minute per     access key. Takes no `dry_run`.
         */
        put: operations["uploadChunk"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the action log of a user description: Newest first: `limit` entries (default 100) after skipping `offset`     newer ones; `meta.more` says whether older entries exist.
         */
        get: operations["listUserLogs"];
        put?: never;
        post?: never;
        /** Clear the action log of a user description: Administrators clear any log; users and resellers their own when     POLICY_USER_DELETE_LOGS allows it.
         */
        delete: operations["clearUserLogs"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the mail domains of a user */
        get: operations["listMailDomains"];
        put?: never;
        /** Create a mail domain description: Spam filter, anti-virus and DKIM follow the add page: on when left out     and the server offers them. A domain the user has answers 409 `E_EXISTS`.
         */
        post: operations["createMailDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a mail domain */
        get: operations["getMailDomain"];
        put?: never;
        post?: never;
        /** Delete a mail domain */
        delete: operations["deleteMailDomain"];
        options?: never;
        head?: never;
        /** Update a mail domain description: The General tab. Fields left out keep their value. `rate_limit` is for     administrators.
         */
        patch: operations["updateMailDomain"];
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the mail accounts of a domain */
        get: operations["listMailAccounts"];
        put?: never;
        /** Create a mail account description: An account the domain has answers 409 `E_EXISTS`. When `send_credentials_to`     is sent, `meta.credentials_sent` says whether the settings mail went out.
         */
        post: operations["createMailAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/accounts/{account}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a mail account */
        get: operations["getMailAccount"];
        put?: never;
        post?: never;
        /** Delete a mail account */
        delete: operations["deleteMailAccount"];
        options?: never;
        head?: never;
        /** Update a mail account description: A field left out keeps its value. `aliases` and `forwards` replace the lists.     `discard_all` together with `forwards` is a validation error.
         */
        patch: operations["updateMailAccount"];
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/accounts/{account}/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the password of a mail account */
        put: operations["changeMailAccountPassword"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/accounts/{account}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a mail account */
        post: operations["suspendMailAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/accounts/{account}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a mail account */
        post: operations["unsuspendMailAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/dns-records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** DNS records a mail domain needs */
        get: operations["getMailDomainDnsRecords"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/letsencrypt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Queue a Let's Encrypt certificate description: Answers 202 with the domain as it is: `ssl.letsencrypt` turns true once     the queued certificate is installed.
         */
        post: operations["requestMailDomainLetsEncrypt"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/rebuild": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rebuild a mail domain description: Administrators only.
         */
        post: operations["rebuildMailDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/smtp-relay": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set the SMTP relay description: Re-added only when the host, username or port changed or a password was sent.
         */
        put: operations["setMailDomainSmtpRelay"];
        post?: never;
        /** Remove the SMTP relay description: Idempotent: 204 when the domain has no relay.
         */
        delete: operations["deleteMailDomainSmtpRelay"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/ssl": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Install an uploaded certificate description: Replacing a Let's Encrypt certificate removes it first, in the same plan.
         */
        put: operations["setMailDomainSsl"];
        post?: never;
        /** Remove the certificate of a mail domain description: Idempotent: 204 when the domain has no SSL.
         */
        delete: operations["deleteMailDomainSsl"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a mail domain */
        post: operations["suspendMailDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/mail-domains/{domain}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a mail domain */
        post: operations["unsuspendMailDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/findings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the open malware findings of a user description: Most severe first. Quarantined and ignored files are not listed.
         */
        get: operations["listMalwareFindings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/findings/{finding}/ignore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Mark a finding as not malware description: Adds the SHA-256 of the file to the ignore list of the user: files     with this content are not reported again.
         */
        post: operations["ignoreMalwareFinding"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/findings/{finding}/quarantine": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Move the file of a finding to quarantine description: The file is read and removed as the user and kept in a root-only     store. A file that changed since the scan answers 422 `E_INVALID`:     scan again first.
         */
        post: operations["quarantineMalwareFinding"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/ignores": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the files a user marked as not malware */
        get: operations["listMalwareIgnores"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/ignores/{sha256}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Report a file content again description: Removes a SHA-256 from the ignore list of the user.
         */
        delete: operations["deleteMalwareIgnore"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/quarantine": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the quarantined files of a user */
        get: operations["listMalwareQuarantine"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/quarantine/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete a quarantined file */
        delete: operations["deleteMalwareQuarantine"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/quarantine/{id}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restore a quarantined file description: Writes the file back to its path as the user, with its permissions.     A file at that path answers 409 `E_EXISTS`, a missing folder 404     `E_NOTEXIST`. The next scan reports the file again unless it is     ignored.
         */
        post: operations["restoreMalwareQuarantine"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/malware/scans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the malware scans of a user description: The 30 newest scan records, newest first.
         */
        get: operations["listMalwareScans"];
        put?: never;
        /** Start a malware scan description: A full scan of one web domain, or of every web domain of the user, in     the background; follow the task. A scan of the user that is already     running answers 409 `E_INUSE` with the running task in `existing`.
         */
        post: operations["startMalwareScan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the Node.js account of a user */
        get: operations["getNodeAccount"];
        /** Enable or remove Node.js for a user */
        put: operations["setNodeEnabled"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the Node.js apps of a user */
        get: operations["listNodeApps"];
        put?: never;
        /** Create a Node.js app */
        post: operations["createNodeApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/detect/{domain}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Detect what package.json proposes for an app */
        get: operations["detectNodeApp"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a Node.js app */
        get: operations["getNodeApp"];
        put?: never;
        post?: never;
        /** Delete a Node.js app */
        delete: operations["deleteNodeApp"];
        options?: never;
        head?: never;
        /** Update a Node.js app */
        patch: operations["updateNodeApp"];
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}/build": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run an npm script on a Node.js app */
        post: operations["buildNodeApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}/env": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the environment of a Node.js app */
        get: operations["getNodeAppEnv"];
        /** Replace the environment of a Node.js app */
        put: operations["setNodeAppEnv"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}/install": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Install npm dependencies of a Node.js app description: Chooses the install command from the lockfile in the app working directory     (`pnpm-lock.yaml`, `yarn.lock`, or `package-lock.json`), otherwise     `npm install`, as the panel install control does. There is no request     field to override it.
         */
        post: operations["installNodeApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read a snapshot of Node.js app logs */
        get: operations["getNodeAppLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}/reload": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reload a Node.js app */
        post: operations["reloadNodeApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}/restart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restart a Node.js app */
        post: operations["restartNodeApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Start a Node.js app */
        post: operations["startNodeApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node-apps/{domain}/stop": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Stop a Node.js app */
        post: operations["stopNodeApp"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node/releases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List installable Node.js majors */
        get: operations["listNodeReleases"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node/versions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the installed Node.js runtimes of a user */
        get: operations["listNodeVersions"];
        put?: never;
        /** Install a Node.js runtime */
        post: operations["installNodeVersion"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node/versions/{version}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Uninstall a Node.js runtime */
        delete: operations["deleteNodeVersion"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node/versions/{version}/default": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Set the default Node.js runtime */
        put: operations["setNodeDefaultVersion"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node/versions/{version}/packages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the global npm packages of a runtime */
        get: operations["listNodePackages"];
        put?: never;
        /** Install a global npm package */
        post: operations["installNodePackage"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node/versions/{version}/packages/check": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check global npm packages for updates */
        post: operations["checkNodePackages"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node/versions/{version}/packages/update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Update every global npm package of a runtime */
        post: operations["updateNodePackages"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/node/versions/{version}/packages/{package}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove a global npm package */
        delete: operations["deleteNodePackage"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/package": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the package of a user */
        put: operations["changeUserPackage"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the password of a user */
        put: operations["changeUserPassword"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the ports of a user description: The entries of the user's pool: single ports (free or assigned to an     app) and free ranges. `meta` holds the totals of the pool and the     server range; the list is not paginated.
         */
        get: operations["listPorts"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports/give": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Give ports to a customer description: Moves free ports of `\{user\}`'s pool to `to`, one of its customers: a     `range` of free ports, or the `count` lowest free ones. Administrators     and resellers only (`PortPolicy::give`). Answers the ports of `to`.
         */
        post: operations["givePorts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports/request": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Ask for more ports description: Sends a notification to the owner of the user (its reseller, or the     administrator). Only for the key's own account, never by an     administrator.
         */
        post: operations["requestPorts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports/reserve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reserve a port description: Assigns a port of the user's own pool (the first free one, or `port`)     to `manual` use, as "Reserve a port" on the page.
         */
        post: operations["reservePort"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports/{range}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete ports of a user description: Administrators only. `?force=1` also deletes assigned ports.
         */
        delete: operations["deletePorts"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports/{range}/public": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Open or close a port to the internet description: Only an assigned single port; opening needs `public_ok`. Administrators     may pass `rule` to link an existing firewall rule on the port.
         */
        put: operations["setPortPublic"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports/{range}/public-ok": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Allow or forbid public ports description: Administrators either way; a reseller may only forbid them on its     customers' ports.
         */
        put: operations["setPortPublicOk"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports/{range}/reclaim": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Take free ports back description: Moves free ports of a customer back into its reseller's pool.
         */
        post: operations["reclaimPorts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ports/{range}/release": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Release a port description: Frees a port the user reserved or an app holds; it stays in the pool.
         */
        post: operations["releasePort"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/secrets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the secrets of a user description: Sorted by name; values are never listed.
         */
        get: operations["listSecrets"];
        put?: never;
        /** Create a secret description: The value is stored as version 1, encrypted with the user's key.     A name that exists answers 409 `E_EXISTS`, more secrets than the     server allows 422 `E_LIMIT`.
         */
        post: operations["createSecret"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/secrets/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Show a secret description: Its kept versions and the apps that reference it; never the value.
         */
        get: operations["getSecret"];
        put?: never;
        post?: never;
        /** Delete a secret description: A secret that an app references answers 409 `E_INUSE` with `used_by`,     unless `force=1`; such apps then fail to start until the reference is     removed or the secret is added again.
         */
        delete: operations["deleteSecret"];
        options?: never;
        head?: never;
        /** Change the description of a secret */
        patch: operations["updateSecret"];
        trace?: never;
    };
    "/users/{user}/secrets/{name}/rollback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Roll a secret back to a kept version description: Copies the version into a new one, like putSecretValue.
         */
        post: operations["rollbackSecret"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/secrets/{name}/value": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Replace the value of a secret description: Stores the next version (the last five are kept) and answers the apps     that reference the secret. With `restart` the running ones are     restarted, so they read the new value; otherwise they keep the old     value until their next start. A value that one of those apps cannot     take (several lines, or quotes for a Docker app) answers 422     `E_INVALID` and changes nothing.
         */
        put: operations["putSecretValue"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/snapshots": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List restic snapshots of a user description: Newest first. Only available when the user's package has incremental backups.
         */
        get: operations["listSnapshots"];
        put?: never;
        /** Create a restic snapshot description: Queues a snapshot of the user. When a backup or restore is already queued,     answers 409 `E_EXISTS` with `existing` set to that task.
         */
        post: operations["createSnapshot"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/snapshots/{snapshot}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a restic snapshot description: Includes the objects the snapshot holds per type.
         */
        get: operations["getSnapshot"];
        put?: never;
        post?: never;
        /** Delete a restic snapshot */
        delete: operations["deleteSnapshot"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/snapshots/{snapshot}/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List files and folders in a restic snapshot description: Paths are relative to the home directory. Entries are read-only.
         */
        get: operations["listSnapshotFiles"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/snapshots/{snapshot}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restore from a restic snapshot description: An empty body restores everything. Send `type` and `object` to restore one     web, dns, mail or database object, or all cron jobs. Send `path` to restore     one file or folder; the restore overwrites the current file.
         */
        post: operations["restoreSnapshot"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ssh-keys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the SSH keys of a user */
        get: operations["listSshKeys"];
        put?: never;
        /** Add an SSH key description: A key line without a comment gets one. A key whose comment or     fingerprint the user already has answers 409 `E_EXISTS`.
         */
        post: operations["addSshKey"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/ssh-keys/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete an SSH key description: `id` is the key's comment, URL-encoded.
         */
        delete: operations["deleteSshKey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the monthly statistics of a user description: Newest first.
         */
        get: operations["listUserStats"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a user description: Suspends the account and its objects; a suspended user answers as it is.
         */
        post: operations["suspendUser"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/tasks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the tasks of a user description: Node.js, Quick Install, Docker apps and queue tasks of the last seven     days, newest first. Paged with `limit` and `offset` (D20).
         */
        get: operations["listUserTasks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/two-factor": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Turn off two-factor authentication description: Users for their own account, administrators for the accounts they     manage. Turning it on stays with the login of the user. Answers 204     without a command when it is already off.
         */
        delete: operations["disableUserTwoFactor"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a user */
        post: operations["unsuspendUser"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the web domains of a user */
        get: operations["listWebDomains"];
        put?: never;
        /** Create a web domain description: As the add page of the panel: the domain with its aliases (`www.DOMAIN`     by default), the DNS zone and mail domain when asked, then the asked     templates and the app port of a template that takes one. A domain the     user has answers 409 `E_EXISTS`; one of another user fails with it too.
         */
        post: operations["createWebDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get a web domain */
        get: operations["getWebDomain"];
        put?: never;
        post?: never;
        /** Delete a web domain description: Deletes the domain with its files, and the app port, Node.js app and     Docker app bound to it (the Docker app's data folder is kept).
         */
        delete: operations["deleteWebDomain"];
        options?: never;
        head?: never;
        /** Update a web domain description: The IP address, the document root and, with the right to change     templates, the templates, proxy, FastCGI cache and app port; the fields     left out keep their value. A new IP also moves the DNS zones of the     domain and its aliases.
         */
        patch: operations["updateWebDomain"];
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/aliases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add an alias to a web domain description: With a DNS record when the domain has a DNS zone; a Let's Encrypt     certificate is queued again to cover it. An alias the domain has     answers 409 `E_EXISTS`.
         */
        post: operations["addWebDomainAlias"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/aliases/{alias}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete an alias of a web domain description: With its DNS record; a Let's Encrypt certificate is queued again     without it.
         */
        delete: operations["deleteWebDomainAlias"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/letsencrypt": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Request a Let's Encrypt certificate description: Queues the certificate for the domain and its aliases, which must     resolve to this server; the queue runs every five minutes. Answers     202 with the domain as it is: `ssl.letsencrypt` turns true once the     certificate is installed.
         */
        post: operations["requestWebDomainLetsEncrypt"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read the last lines of a web domain log description: The error log by default, or the access log with `type=access`; the     newest line comes last (E37 spec §4.1).
         */
        get: operations["getWebDomainLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/php": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get the PHP of a web domain description: Its version and profile, the versions and profiles the package allows,     and the effective PHP limits with their source.
         */
        get: operations["getWebDomainPhp"];
        /** Set the PHP of a web domain description: A new version changes the backend template to `PHP-X_Y`; the pool is     written with the profile. Both must be allowed by the package of the     owner unless the domain already has them (`403`).
         */
        put: operations["setWebDomainPhp"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/purge-cache": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Purge the NGINX cache of a web domain description: On servers where NGINX serves the domains; 403 elsewhere.
         */
        post: operations["purgeWebDomainCache"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/rebuild": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rebuild a web domain description: Writes the configuration of the domain again. Administrators only.
         */
        post: operations["rebuildWebDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/ssl": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Install a certificate or change HTTPS settings description: With `certificate` (and `key` for a first certificate) the uploaded     certificate is installed or replaced; a Let's Encrypt certificate is     removed first. Without it, `force` and `hsts` change for the     certificate the domain has.
         */
        put: operations["setWebDomainSsl"];
        post?: never;
        /** Turn SSL off description: Removes the certificate (uploaded or Let's Encrypt), forced HTTPS and     HSTS. A domain without SSL answers as it is.
         */
        delete: operations["deleteWebDomainSsl"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/suspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Suspend a web domain description: A suspended domain answers as it is.
         */
        post: operations["suspendWebDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{user}/web-domains/{domain}/unsuspend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Unsuspend a web domain */
        post: operations["unsuspendWebDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/web-domains": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List the web domains of every user description: Every user's web domains for an administrator's key, those of the reseller     and its customers for a reseller's key; a user's key answers 403     (`listWebDomains` covers it). Sorted by user, then domain. With     `updated_since`, only the users whose web domains changed at or after that     time are returned, each with all its web domains: `meta.as_of` is the next     `updated_since`, `meta.users` every user in scope and     `meta.changed_users` the users returned (E43 B2).
         */
        get: operations["listAllWebDomains"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** AccessKey */
        AccessKey: {
            /** description: the access key id, 20 letters and digits */
            id: string;
            /** description: the permission sets; empty for an administrator's key without sets, which may run every command */
            permissions: string[];
            comment: string;
            /** description: in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
            /** description: addresses and networks the key is limited to; empty when unrestricted (E43 B6) */
            allowed_ips: string[];
            /** description: ISO 8601 time in UTC after which the key is refused; null without an expiry */
            expires_at: string | null;
        };
        /** AccessKeySet */
        AccessKeySet: {
            name: string;
            /** description: `2`: REST API v2 only, API v1 refuses the set; `1`: a set of API v1, whose commands API v2 runs too enum: \{integer\}
             */
            api: 1 | 2;
            description: string | null;
        };
        /** AddReservedPortsRequest */
        AddReservedPortsRequest: {
            range: string;
            comment?: string | null;
        };
        /** AddSshKeyRequest description: POST /users/\{user\}/ssh-keys: one public key line of authorized_keys.
         */
        AddSshKeyRequest: {
            /** description: The public key line: type, key and an optional comment, which identifies the key; a missing comment is generated. At most 16384 characters, one line. */
            key: string;
        };
        /** AdoptPortRuleRequest */
        AdoptPortRuleRequest: {
            port: number;
            rule: number;
        };
        /** AllocatePortsRequest */
        AllocatePortsRequest: {
            user: string;
            range?: string | null;
            count?: number | null;
            public_ok?: boolean | null;
            comment?: string | null;
        };
        /** ApiRequest */
        ApiRequest: {
            /** description: the request id (`X-Request-Id`) */
            id: string;
            /** description: the operationId */
            operation: string;
            method: string;
            /** description: the path as called, without the query */
            path: string;
            /** description: `running` less than 15 minutes after the start without an end, `unknown` after that enum: \{string\}
             */
            state: "running" | "finished" | "unknown";
            /** description: HTTP status of the answer, null unless finished */
            status: number | null;
            /** description: error code of a failed answer */
            error_code: string | null;
            /** description: the task of a 202 answer (`GET /tasks/\{id\}`) */
            task_id: string | null;
            /** description: the Location of a 201 or 202 answer */
            location: string | null;
            /** description: ISO 8601 (UTC) */
            started_at: string;
            /** description: ISO 8601 (UTC), null unless finished */
            finished_at: string | null;
        };
        /** ApiRole description: Role of a user in API v2 answers and requests. enum: \{string\}
         */
        ApiRole: "admin" | "reseller" | "user";
        /** AppProcess */
        AppProcess: {
            domain: string;
            name: string;
            kind: string;
            preset: string;
            start: string;
            cwd: string;
            port: number | null;
            memory_mb: string;
            cpus: string;
            template: string | null;
            state: string;
            status: string;
            running: string;
            suspended: string;
            pid: string | null;
            memory_used_mb: string;
            cpu_seconds: string;
            restarts: string;
            uptime_seconds: string;
            reload: string | null;
            runtime_missing: string | null;
            created_at: string | null;
        };
        /** description: APP_PROCESSES limits of the user's package; the list is not paginated (E42). */
        AppProcessListMeta: {
            /** description: Whether the package allows app processes. */
            allowed: boolean;
            totals: {
                running: number;
                stopped: number;
                failed: number;
                suspended: number;
            };
            /** description: APP_PROCESSES_MAX: a number or `unlimited`. */
            limit: string;
            /** description: Whether another process fits. */
            room: boolean;
            /** description: Highest memory of one process. */
            max_memory_mb: number;
            /** description: Memory of a new process when none is given. */
            default_memory_mb: number;
            /** description: APP_PROCESSES_CPUS: CPUs of one process, or `unlimited`. */
            max_cpus: string;
        };
        /** description: Cursor metadata for log snapshots. */
        AppProcessLogMeta: {
            /** enum: \{string\} */
            stream: "process" | "task";
            /** description: Cursor for the next snapshot; pass as `after`. */
            next: string | null;
        };
        /** AuthLogEntry */
        AuthLogEntry: {
            /** description: in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            time: string | null;
            /** description: the client's address */
            ip: string;
            /** description: whether the login succeeded */
            success: boolean;
            user_agent: string;
        };
        /** Backup */
        Backup: {
            name: string;
            /** description: the owner */
            user: string;
            type: string;
            size_mb: number;
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
            runtime_seconds: number;
            content: {
                web: string[];
                dns: string[];
                mail: string[];
                db: string[];
                udir: string[];
                cron: boolean;
            };
        };
        /** BackupExclusions */
        BackupExclusions: {
            web: string[];
            dns: string[];
            mail: string[];
            db: string[];
            cron: string[];
            user: string[];
        };
        /** description: The `backups` tab of the server settings. */
        BackupsSettings: {
            /** description: Read-only. */
            directory: string;
            local: boolean;
            mode: string;
            level: number;
            remote: boolean;
            remote_type: string | null;
            host: string | null;
            port: number | null;
            username: string | null;
            path: string | null;
            bucket: string | null;
            key_id: string | null;
            password: components["schemas"]["SecretFlag"];
            incremental: boolean;
            repo: components["schemas"]["SecretFlag"];
            snapshots: number;
            keep_daily: number;
            keep_weekly: number;
            keep_monthly: number;
            keep_yearly: number;
        };
        /** BuildNodeAppRequest */
        BuildNodeAppRequest: {
            script?: string | null;
        };
        /** ChangeDatabasePasswordRequest description: PUT /users/\{user\}/databases/\{database\}/password.
         */
        ChangeDatabasePasswordRequest: {
            password: string;
        };
        /** ChangeFileModeRequest description: Body of `changeFileMode` (E34 batch 5 spec §4.2).
         */
        ChangeFileModeRequest: {
            /** description: Entries relative to the home directory. */
            paths: string[];
            /** description: Octal mode, e.g. `0644` or `755`. */
            mode: string;
            /** description: With `recursive`: the mode of the files inside a folder (default `mode`). */
            files_mode?: string | null;
            /** description: A folder: change everything inside too (folders get `mode`, files `files_mode`; symbolic links are skipped). Without it only the folder itself changes. */
            recursive?: boolean;
        };
        /** ChangeMailAccountPasswordRequest description: PUT /users/\{user\}/mail-domains/\{domain\}/accounts/\{account\}/password.
         */
        ChangeMailAccountPasswordRequest: {
            password: string;
        };
        /** ClosePortRuleRequest */
        ClosePortRuleRequest: {
            rule: number;
        };
        /** CompressFilesRequest description: Body of `compressFiles` (E34 batch 5 spec §4.2).
         */
        CompressFilesRequest: {
            /** description: Entries of one folder, relative to the home directory. */
            paths: string[];
            /** description: Name of the new zip archive in that folder, ending in `.zip`. */
            name: string;
        };
        /** CopyPackageRequest description: POST /packages/\{package\}/copy
         */
        CopyPackageRequest: {
            /** description: The name of the copy. */
            name: string;
        };
        /** CreateAccessKeyRequest description: POST /users/\{user\}/access-keys (E34 batch 6 §4.6, D62), with the address     list and expiry of E43 B6.
         */
        CreateAccessKeyRequest: {
            /** description: Permission sets (see GET /access-key-sets). At least one, except for the own key of an administrator, made with a key without sets: no set gives every command. */
            permissions: string[];
            /** description: A note for the key, at most 255 characters. */
            comment?: string | null;
            /** description: IPv4 or IPv6 addresses or CIDR networks the key is limited to, at most 20; empty or absent means any address. Set once: a different list means a new key. */
            allowed_ips?: string[] | null;
            /** description: ISO 8601 time after which the key is refused, at least an hour and at most three years ahead; absent or null means no expiry. Set once. */
            expires_at?: string | null;
        };
        /** CreateFileRequest description: Body of `createDirectory` and `createFile` (E34 batch 5 spec §4.2).
         */
        CreateFileRequest: {
            /** description: Parent folder relative to the home directory; the home directory when left out. */
            path?: string | null;
            /** description: Name of the new entry: no slash, not `.` or `..`. */
            name: string;
        };
        /** CreateUserSecretRequest description: POST /users/\{user\}/secrets: a new secret of the secret store (E38).
         */
        CreateUserSecretRequest: {
            /** description: A path of one to five parts of letters, digits, `_`, `.` and `-`, for example `/shop/db_password`; at most 128 characters. */
            name: string;
            /** description: The value, 1 byte to 32 KiB; it is never returned. One final line break is dropped. */
            value: string;
            /** description: At most 255 characters, without quotes, `$`, backquote, backslash or `|`. */
            description?: string | null;
        };
        /** CronJob */
        CronJob: {
            id: number;
            /** description: the owner */
            user: string;
            /** description: five crontab fields */
            schedule: string;
            command: string;
            suspended: boolean;
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** description: A page of a cross-user list (E43 B2): `total`, `limit` and `offset` as in `ListMeta`, with the change filter. */
        CrossUserListMeta: {
            /** description: Items before limit and offset. */
            total: number;
            limit?: number;
            offset?: number;
            /** Format: date-time description: Server time (UTC) when the listing started: the next `updated_since`.
             */
            as_of: string | null;
            /** description: Every user in scope; a client drops the users that are no longer listed. */
            users: string[];
            /** description: The users whose objects are returned: every user in scope without `updated_since`. */
            changed_users: string[];
            /** description: The server time zone. Present on listAllCronJobs. */
            timezone?: string;
        };
        /** Database */
        Database: {
            /** description: the full name, with the owner prefix */
            name: string;
            /** description: the name without the owner prefix */
            short_name: string;
            /** description: the owner */
            user: string;
            /** description: the full database user name */
            db_user: string;
            type: string;
            host: string;
            charset: string;
            disk_mb: number;
            suspended: boolean;
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** description: The `databases` tab of the server settings. */
        DatabasesSettings: {
            /** description: Read-only. */
            db_system: string;
            pma_alias: string | null;
            pga_alias: string | null;
            db_admin_port: number | null;
            /** description: Read-only through the API (403 on a change). */
            pma_sso: boolean;
            /** description: Read-only through the API (403 on a change). */
            pma_restrict: boolean;
            /** description: The database hosts; setDatabaseHostPassword changes the password of a MySQL host. */
            hosts: {
                host: string;
                type: string;
                port: number | null;
                max_databases: number | null;
                databases: number;
                suspended: boolean;
            }[];
        };
        /** DeleteFilesRequest description: Body of `deleteFiles` (E34 batch 5 spec §4.2).
         */
        DeleteFilesRequest: {
            /** description: Entries relative to the home directory; a folder is deleted with its content. */
            paths: string[];
        };
        /** DnsRecord */
        DnsRecord: {
            id: number | string;
            name: string;
            type: string;
            value: string;
            priority: number | null;
            ttl: number | null;
            suspended: boolean;
            created_at: string | null;
        };
        /** description: The `dns` tab of the server settings. */
        DnsSettings: {
            /** description: Read-only. */
            dns_system: string;
            /** description: Read-only. */
            dnssec: boolean;
            /** description: The DNS cluster hosts (read-only). */
            hosts: {
                host: string;
                port: number | null;
                type: string;
                user: string;
                dns_user: string;
                suspended: boolean;
            }[];
        };
        /** DnsZone */
        DnsZone: {
            domain: string;
            user: string;
            ip: string;
            template: string;
            ttl: number;
            expiry: string;
            soa: string;
            serial: number | null;
            dnssec: boolean | null;
            records: number;
            suspended: boolean;
            created_at: string | null;
        };
        /** DnsZoneDnssec */
        DnsZoneDnssec: {
            domain: string;
            record: string;
            key_tag: number | string;
            flag: number | string;
            algorithm: number | string;
            key: string;
            ds: string;
        };
        /** description: One Docker app. Detail fields appear on `getDockerApp` only. */
        DockerApp: {
            name: string;
            slug: string;
            app_name: string;
            version: string;
            latest_version: string;
            update_available: boolean;
            domain: string | null;
            url: string | null;
            ssl: boolean;
            web_port: string | null;
            extra_ports: string | null;
            state: string;
            status: string;
            reason: string | null;
            suspended: boolean;
            busy: boolean;
            previous_version: string | null;
            cpus: string;
            memory_mb: number;
            cpu: number;
            memory_used_mb: number;
            containers: number;
            running_containers: number;
            created_at: string | null;
            /** description: Compose services; present on detail only. */
            services?: components["schemas"]["DockerAppServiceEntry"][];
            /** description: Published ports; present on detail only. */
            ports?: components["schemas"]["DockerAppPortEntry"][];
            /** description: Post-install note; present on detail only. */
            post_install?: string | null;
            /** description: Whether a rollback is available; present on detail only. */
            rollback?: boolean;
            /** description: Last database dump path; present on detail only. */
            last_dump?: string | null;
        };
        /** description: One Docker app environment variable (D42). */
        DockerAppEnvEntry: {
            name: string;
            label: string;
            type: string;
            options?: string[];
            secret: boolean;
            immutable: boolean;
            required: boolean;
            pattern?: string;
            set: boolean;
            /** description: Omitted for secrets and generated defaults. */
            value?: string;
        };
        /** description: Docker engine state and DOCKER_APPS limits; the app list is not paginated (E34 batch 4 §4.3). */
        DockerAppListMeta: {
            /** description: Whether the Docker engine is installed on the server. */
            engine: boolean;
            totals: {
                running: number;
                stopped: number;
                failed: number;
                busy: number;
                suspended: number;
            };
            /** description: Maximum apps from DOCKER_APPS (`unlimited` or a number). */
            limit: string;
            /** description: Whether another app fits under the limit. */
            room: boolean;
        };
        /** description: Cursor metadata for Docker log snapshots (D43). */
        DockerAppLogMeta: {
            /** description: Cursor for the next snapshot; pass as `after`. Null when there is nothing newer. */
            next: string | null;
        };
        DockerAppPortEntry: {
            name: string;
            port: string;
            container: string;
            public: boolean;
            description: string;
        };
        DockerAppServiceEntry: {
            service: string;
            image: string;
            state: string;
            health: string;
            status: string;
        };
        /** DockerCatalogApp */
        DockerCatalogApp: {
            slug: string;
            name: string;
            summary: string;
            description: string | null;
            category: string;
            version: string;
            versions: unknown[];
            latest_version: string;
            homepage: string | null;
            changelog: string | null;
            license: string | null;
            admin_only: boolean;
            web: boolean;
            requirements: string | string[];
            limits: string | string[];
            ports: string | string[];
            variables: string | string[];
            dumps: boolean;
            icon: string | null;
        };
        /** DockerCatalogEntry */
        DockerCatalogEntry: {
            slug: string;
            name: string;
            summary: string;
            category: string;
            version: string;
            versions: unknown[];
            admin_only: boolean;
            web: boolean;
            homepage: string | null;
            license: string | null;
            requirements: {
                memory: string | null;
                disk: string | null;
            };
            icon: string | null;
        };
        /** DockerEngine */
        DockerEngine: {
            installed: boolean;
            running: boolean;
            version: string | null;
            compose_version: string | null;
            data_root: string | null;
            disk_used: number;
            disk_free: number;
            images: number;
            containers: number;
            apps: number;
            users: number;
            report: {
                time: string | null;
                findings: {
                    user: string;
                    app: string;
                    type: string;
                    detail: string;
                    repaired: boolean;
                }[];
            };
        };
        /** DownloadFilesRequest description: Body of `downloadFiles` (E34 batch 5 spec §4.4).
         */
        DownloadFilesRequest: {
            /** description: Entries of one folder, relative to the home directory; not the home directory itself. One file is sent as it is, a folder or several entries as a zip. */
            paths: string[];
            /** description: Show one file in the browser when its type allows it (images, audio, video, PDF, plain text; never SVG). Ignored for a zip. */
            inline?: boolean;
        };
        DryRun: {
            data: {
                /** constant: */
                dry_run: true;
                steps: {
                    /** description: What the step does. */
                    label: string;
                    /** description: The v-* command of the step. */
                    command: string;
                    /** description: Arguments of the command; secrets are masked. */
                    args: string[];
                }[];
            };
        };
        Error: {
            error: {
                code: components["schemas"]["ErrorCode"];
                message: string;
                /** description: E_VALIDATION: the messages of each invalid field. */
                fields?: {
                    [key: string]: string[];
                };
                /** description: E_FORBIDDEN by a permission set: the commands the key may not run. */
                commands?: string[];
                /** description: E_EXISTS when the server can point at the duplicate: its path under /api/v2, or a queued backup or restore task (D21). */
                existing?: string | components["schemas"]["Task"];
                /** description: The step of a change that failed. */
                step?: components["schemas"]["PlanStep"] | null;
                /** description: The steps that ran before the failed one; they stay applied. */
                applied?: components["schemas"]["PlanStep"][];
                /** description: E_EXISTS of a file operation: the names that exist in the destination. */
                conflicts?: string[];
                /** description: A failed file operation: the path (relative to the home directory) whose step failed. */
                path?: string | null;
                /** description: A failed file operation over several paths: the paths finished before the failure; they stay changed. */
                done?: string[];
            };
        };
        /** description: Error names of the command exit codes (func/main.sh) and of the API layer. enum: \{string\}
         */
        ErrorCode: "E_UNAUTHENTICATED" | "E_API_DISABLED" | "E_FORBIDDEN" | "E_NOTEXIST" | "E_GONE" | "E_VALIDATION" | "E_RATE_LIMIT" | "E_METHOD_NOT_ALLOWED" | "E_SERVER" | "E_ARGS" | "E_INVALID" | "E_EXISTS" | "E_SUSPENDED" | "E_UNSUSPENDED" | "E_INUSE" | "E_LIMIT" | "E_PASSWORD" | "E_DISABLED" | "E_PARSING" | "E_DISK" | "E_LA" | "E_CONNECT" | "E_FTP" | "E_DB" | "E_RRD" | "E_UPDATE" | "E_RESTART";
        /** ExtractArchiveRequest description: Body of `extractArchive` (E34 batch 5 spec §4.2, D52).
         */
        ExtractArchiveRequest: {
            /** description: Archive relative to the home directory: `.zip`, `.tar.gz`, `.tgz`, `.tar.bz2`, `.tbz`, `.tar.zst` or `.7z`. */
            path: string;
            /** description: A folder that does not exist yet, relative to the home directory; it is created with its missing parents. */
            destination: string;
        };
        /** FileContent */
        FileContent: {
            /** description: path relative to the home directory */
            path: string;
            /** description: the text; bytes that are not UTF-8 are replaced (see `utf8`). readFile only */
            content?: string;
            /** description: SHA-256 of the bytes on disk, in hexadecimal: send it back with saveFile */
            hash: string;
            /** description: bytes */
            size: number;
            /** description: modification time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            modified_at: string | null;
            /** description: MIME type */
            mime: string | null;
            /** description: false when the file is not valid UTF-8: `content` is scrubbed and saving it back would change the file. readFile only */
            utf8?: boolean;
        };
        /** FileEntry */
        FileEntry: {
            name: string;
            /** description: path relative to the home directory; empty for the home directory itself */
            path: string;
            /** enum: \{string\} */
            type: "file" | "directory" | "link" | "other";
            /** description: bytes */
            size: number;
            /** description: octal mode, e.g. 0644 */
            mode: string;
            owner: string;
            group: string;
            /** description: modification time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            modified_at: string | null;
            /** description: target of a symbolic link */
            link_target: string | null;
            /** description: what a symbolic link points to: folder, file, nothing, other enum: \{string|null\}
             */
            link_type: "d" | "f" | "missing" | "o" | null;
            /** description: whether a symbolic link points inside the home directory; false for other entries */
            link_inside: boolean;
            /** description: MIME type; null in lists, which do not read it */
            mime: string | null;
            /** description: whether the user may write it; null in lists, which do not test it */
            writable: boolean | null;
            /** description: false for a name the panel cannot address (not UTF-8, control characters): listed, but no operation accepts it */
            valid_name: boolean;
        };
        /** description: A name search answers at most 500 entries; the list is not paginated (E34 batch 5 §4.1). */
        FileSearchMeta: {
            /** description: Whether more than 500 entries matched. */
            truncated: boolean;
        };
        /** FileSearchResult */
        FileSearchResult: {
            name: string;
            /** description: path relative to the home directory */
            path: string;
            /** enum: \{string\} */
            type: "file" | "directory" | "link" | "other";
            /** description: bytes */
            size: number;
        };
        /** FinishUploadRequest description: Body of `finishUpload` (E34 batch 5 spec §4.3).
         */
        FinishUploadRequest: {
            /** description: A file that exists at the target: `fail` (default; `409` with `conflicts`), `skip` (the upload is dropped), `overwrite` or `rename` (first free "name (n).ext"). enum: \{string\}
             */
            on_conflict?: "fail" | "skip" | "overwrite" | "rename";
        };
        /** FirewallBan */
        FirewallBan: {
            /** description: an address or a network; URL-encode it in paths */
            ip: string;
            /** enum: \{string\} */
            chain: "SSH" | "WEB" | "FTP" | "DNS" | "MAIL" | "DB" | "ARCPANEL";
            /** description: when the address was banned, in the server's time zone */
            created_at: string | null;
        };
        /** FirewallIpset */
        FirewallIpset: {
            name: string;
            /** description: a URL, `script:PATH` or a file */
            source: string;
            /** enum: \{string\} */
            ip_version: "v4" | "v6";
            auto_update: boolean;
            suspended: boolean;
            /** description: in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** FirewallRule */
        FirewallRule: {
            /** description: the position of the rule; rules apply in this order */
            id: number;
            /** enum: \{string\} */
            action: "ACCEPT" | "DROP";
            /** enum: \{string\} */
            protocol: "TCP" | "UDP" | "ICMP";
            /** description: a port, a range or a list; `0` is every port */
            port: string;
            /** description: an address, a network, or `ipset:NAME` */
            source: string;
            comment: string | null;
            suspended: boolean;
            /** description: the port registry's rule (comment `arcpanel-port-…`): it can be read and moved, not changed */
            managed: boolean;
            /** description: when the rule was last written (created, changed or moved), in the server's time zone */
            updated_at: string | null;
        };
        /** description: The `general` tab of the server settings. */
        GeneralSettings: {
            hostname: string;
            timezone: string;
            language: string;
            theme: string;
            user_theme: boolean;
            debug: boolean;
            experimental: boolean;
            /** description: Read-only. */
            version: string;
            /** description: Read-only. */
            release_branch: string;
        };
        /** GivePortsRequest */
        GivePortsRequest: {
            to: string;
            range?: string | null;
            count?: number | null;
        };
        /** Graph */
        Graph: {
            /** description: the id getGraph takes, for example `la`, `mem` or `net_eth0` */
            id: string;
            title: string;
            /** description: the kind of graph, for example `la`, `mem`, `net`, `web` or `db` */
            type: string;
        };
        /** GraphData */
        GraphData: {
            id: string;
            title: string;
            /** description: `daily`, `weekly`, `monthly`, `yearly`, `biennially` or `triennially` */
            period: string;
            /** description: the unit of the values, for example `Connections` or `KBytes` */
            unit: string | null;
            /** description: the first point, in seconds since the Unix epoch */
            start: number;
            /** description: the end of the period, in seconds since the Unix epoch */
            end: number;
            /** description: seconds between two points */
            step: number;
            /** description: the names of the series, in the order of `values` */
            series: string[];
            /** description: `time` in seconds since the Unix epoch; one value per series */
            points: {
                time: number;
                values: (number | null)[];
            }[];
        };
        /** InstallNodePackageRequest description: POST /users/\{user\}/node/versions/\{version\}/packages
         */
        InstallNodePackageRequest: {
            spec: string;
        };
        /** InstallNodeVersionRequest description: POST /users/\{user\}/node/versions
         */
        InstallNodeVersionRequest: {
            spec: string;
        };
        /** Ip */
        Ip: {
            /** description: the address; URL-encode it in paths where needed */
            ip: string;
            netmask: string;
            /** description: the network interface */
            interface: string;
            /** description: shared by every account, or dedicated to `owner` */
            shared: boolean;
            owner: string;
            /** description: the assigned domain */
            name: string | null;
            /** description: the public address in front of this one */
            nat: string | null;
            /** description: web domains on the address */
            web_domains: number;
            /** description: accounts that use the address */
            users: string[];
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** LetsEncryptRequest description: POST /users/\{user\}/web-domains/\{domain\}/letsencrypt.
         */
        LetsEncryptRequest: {
            /** description: The key type of the certificate; the domain's current one when left out. enum: \{string\}
             */
            key_algorithm?: "ecdsa-256" | "ecdsa-384" | "rsa";
        };
        /** description: Without `limit` only `total` is present and `data` is the full list. With `limit`, `offset` is present too (0 when the client omits it) and `data` is that page. */
        ListMeta: {
            /** description: Items before limit and offset. */
            total: number;
            limit?: number;
            offset?: number;
            /** description: The server time zone. Present on listCronJobs. */
            timezone?: string;
        };
        /** LogEntry */
        LogEntry: {
            /** description: in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            time: string | null;
            /** description: `Info`, `Warning` or `Error` */
            level: string;
            /** description: the area of the panel, for example `Web` or `System` */
            category: string;
            /** description: plain text as the command logged it */
            message: string;
        };
        /** description: A page of the newest log entries (E34 batch 6 D60): `limit` (default 100) entries after `offset` newer ones. */
        LogListMeta: {
            limit: number;
            offset: number;
            /** description: Whether older entries exist after this page. */
            more: boolean;
        };
        /** MailAccount */
        MailAccount: {
            /** description: the local part */
            account: string;
            /** description: accountdomain: */
            address: string;
            aliases: string[];
            /** description: addresses, without the discard marker */
            forwards: string[];
            /** description: incoming mail is not stored */
            forward_only: boolean;
            /** description: mail is discarded */
            discard_all: boolean;
            /** description: the autoreply text, null when it is off */
            autoreply: string | null;
            /** description: megabytes, null when unlimited */
            quota_mb: number | null;
            /** description: messages per hour, null for the system default */
            rate_limit: number | null;
            disk_mb: number;
            suspended: boolean;
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** MailDnsRecord */
        MailDnsRecord: {
            name: string;
            type: string;
            value: string;
            /** description: null for a record type without a priority */
            priority: number | null;
        };
        /** MailDomain */
        MailDomain: {
            domain: string;
            /** description: the owner */
            user: string;
            antispam: boolean;
            antivirus: boolean;
            dkim: boolean;
            reject: boolean;
            /** description: the address that receives mail for unknown accounts */
            catchall: string | null;
            /** description: the webmail client, null when webmail is off */
            webmail: string | null;
            /** description: messages per hour, null for the system default */
            rate_limit: number | null;
            ssl: {
                enabled: boolean;
                /** description: the certificate comes from Let's Encrypt */
                letsencrypt: boolean;
                /** description: the stored key type enum: \{string|null\}
                 */
                key_algorithm: "ecdsa-256" | "ecdsa-384" | "rsa" | null;
                /** description: The installed certificate, null without SSL; only part of a single domain. */
                certificate?: {
                    subject: string;
                    /** description: the names it covers */
                    names: string[];
                    issuer: string;
                    /** description: start of validity, UTC, YYYY-MM-DDTHH:MM:SSZ */
                    not_before: string | null;
                    /** description: end of validity, UTC, YYYY-MM-DDTHH:MM:SSZ */
                    not_after: string | null;
                } | null;
            };
            /** description: The SMTP relay, null when the domain sends mail itself. The password is never returned. */
            smtp_relay: {
                host: string;
                port: number | null;
                username: string;
            } | null;
            accounts: number;
            disk_mb: number;
            suspended: boolean;
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** description: The `mail` tab of the server settings. */
        MailSettings: {
            /** description: Read-only. */
            mail_system: string;
            /** description: Read-only. */
            imap_system: string | null;
            /** description: Read-only. */
            antivirus_system: string | null;
            /** description: Read-only. */
            antispam_system: string | null;
            /** description: Read-only. */
            webmail_system: string | null;
            webmail_alias: string | null;
            webmail_port: number | null;
            webmail_link: string | null;
            relay: boolean;
            relay_host: string | null;
            relay_port: number | null;
            relay_user: string | null;
            relay_password: components["schemas"]["SecretFlag"];
        };
        /** MalwareFinding */
        MalwareFinding: {
            /** description: 16 hex characters, stable across scans of the same file */
            id: string;
            domain: string;
            /** description: relative to the domain's public_html */
            path: string;
            sha256: string;
            /** description: bytes */
            size: number;
            /** description: modification time of the file when it was scanned, server time */
            modified_at: string | null;
            /** description: critical, high or medium: the most severe of the rules */
            severity: string;
            /** description: ids of the rules that matched */
            rules: string[];
            /** description: what each rule detects, in the order of `rules` */
            descriptions: string[];
            /** description: the line of the most severe match */
            line: number;
            /** description: that line, at most 200 characters, control characters replaced */
            snippet: string;
            /** description: first reported, server time */
            detected_at: string | null;
            /** description: the scan that reported the current content */
            scan_id: string;
        };
        /** MalwareIgnore */
        MalwareIgnore: {
            sha256: string;
            /** description: the domain of the finding that was marked */
            domain: string;
            /** description: the path of the finding that was marked */
            path: string;
            rules: string[];
            /** description: server time */
            added_at: string | null;
        };
        /** MalwareQuarantine */
        MalwareQuarantine: {
            /** description: 14 digits */
            id: string;
            domain: string;
            /** description: where the file goes back on restore, relative to public_html */
            path: string;
            sha256: string;
            /** description: bytes */
            size: number;
            /** description: octal permissions it gets back on restore, for example `644` */
            mode: string;
            /** description: critical, high or medium */
            severity: string;
            rules: string[];
            /** description: server time */
            quarantined_at: string | null;
        };
        /** MalwareScan */
        MalwareScan: {
            /** description: 14 digits */
            id: string;
            /** description: null when every web domain of the user was scanned */
            domain: string | null;
            /** description: full or incremental (only new and changed files) */
            mode: string;
            /** description: manual or nightly */
            trigger: string;
            /** description: running, done or failed */
            status: string;
            /** description: server time */
            started_at: string | null;
            /** description: server time */
            finished_at: string | null;
            /** description: candidate files */
            files: number;
            /** description: files read (the others were unchanged since the last scan) */
            changed: number;
            /** description: files above 2 MiB, not read */
            skipped: number;
            /** description: files the user cannot read */
            errors: number;
            /** description: open findings of the scanned domains after the scan */
            findings: number;
            /** description: findings not reported before */
            new: number;
            /** description: new findings per domain */
            new_summary: {
                domain: string;
                critical: number;
                high: number;
                medium: number;
            }[];
            /** description: version of the rules */
            rules_version: string;
            /** description: domains that could not be scanned, and why */
            error: string | null;
        };
        /** MalwareSummary */
        MalwareSummary: {
            user: string;
            /** description: open findings */
            findings: number;
            critical: number;
            high: number;
            medium: number;
            quarantined: number;
            /** description: start of the newest scan, server time; null when never scanned */
            last_scan_at: string | null;
            /** description: running, done or failed */
            last_status: string | null;
        };
        /** Me */
        Me: {
            /** description: the access key id */
            access_key_id: string;
            /** description: the owner of the key; every call acts as this user */
            user: string;
            role: components["schemas"]["ApiRole"];
            /** description: whether the user may only read (no write endpoint answers) */
            read_only: boolean;
            permissions: string[];
            /** description: the commands the key may run, `*` when unrestricted */
            commands: string[];
            panel_version: string;
            api_version: string;
            /** description: the server's identifier (SERVER_ID), the same for every key of the server (E43 B1) */
            server_id: string;
            /** description: ISO 8601 expiry of the calling key, null without one */
            key_expires_at: string | null;
            /** description: addresses and networks the calling key is limited to; empty when unrestricted */
            key_allowed_ips: string[];
        };
        /** MoveFirewallRuleRequest description: POST /system/firewall/rules/\{rule\}/move (E34 batch 6 spec D59).
         */
        MoveFirewallRuleRequest: {
            /** description: `up` swaps the rule with the one before it, `down` with the one after it. enum: \{string\}
             */
            direction: "up" | "down";
        };
        /** NetworkInterface */
        NetworkInterface: {
            /** description: for example `eth0` */
            name: string;
        };
        /** NewAccessKey */
        NewAccessKey: {
            /** description: the access key id, 20 letters and digits */
            id: string;
            permissions: string[];
            comment: string;
            /** description: in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
            /** description: addresses and networks the key is limited to; empty when unrestricted (E43 B6) */
            allowed_ips: string[];
            /** description: ISO 8601 time in UTC after which the key is refused; null without an expiry */
            expires_at: string | null;
            /** description: the secret access key; shown only here. Authenticate with `Authorization: Bearer ID:SECRET`. */
            secret: string;
        };
        /** NodeAccount */
        NodeAccount: {
            enabled: string;
            default_version: string | null;
            allowed_versions: string;
            limit: string;
            room: string;
            runtimes: components["schemas"]["NodeRuntime"][];
        };
        /** NodeApp */
        NodeApp: {
            domain: string;
            /** description: the owner */
            user: string;
            name: string;
            start: string;
            script: string;
            cwd: string;
            node_version: string;
            /** description: the installed version the app runs with; null in listAllNodeApps */
            runtime: string | null;
            port: string;
            instances: string;
            max_memory_mb: string;
            template: string;
            state: string;
            /** description: the live state of pm2; null in listAllNodeApps, which reads only the records */
            status: string | null;
            online: boolean | null;
            reason: string | null;
            pid: string | null;
            cpu: number | null;
            memory_mb: number | null;
            restarts: number | null;
            uptime_seconds: number | null;
            url: string;
            ssl: string;
            suspended: string;
            created_at: string | null;
        };
        /** description: One environment variable (D41). */
        NodeAppEnvEntry: {
            name: string;
            /** description: Whether a non-empty value is stored. */
            set: boolean;
            /** description: Present only when `reveal=1` and the key holds `v2-apps` or `v2-write`. */
            value?: string;
        };
        /** description: The user's pm2 daemon and NODE_APPS limits; the app list is not paginated (E34 batch 4 §4.2). */
        NodeAppListMeta: {
            /** description: Whether the user's pm2 daemon is running. */
            daemon: boolean;
            totals: {
                online: number;
                stopped: number;
                errored: number;
                suspended: number;
            };
            /** description: Maximum apps from NODE_APPS (`unlimited` or a number). */
            limit: string;
            /** description: Whether another app fits under the limit. */
            room: boolean;
        };
        /** description: Cursor metadata for log snapshots (D43). */
        NodeAppLogMeta: {
            /** enum: \{string\} */
            stream: "out" | "err" | "install" | "build";
            /** description: Cursor for the next snapshot; pass as `after`. Null when there is nothing newer. */
            next: string | null;
        };
        /** NodePackage */
        NodePackage: {
            name: string;
            version: string;
            latest: string | null;
            outdated: boolean;
            bundled: string;
        };
        /** NodeRelease */
        NodeRelease: {
            major: string;
            latest: string;
            lts: string | null;
            status: string;
            eol: string | null;
            cached: string;
            allowed: string;
        };
        /** NodeRuntime */
        NodeRuntime: {
            version: string;
            major: string;
            default: string;
            lts: string | null;
            status: string;
            eol: string | null;
            size_mb: string;
            packages: string;
        };
        /** Notification */
        Notification: {
            id: number;
            /** description: plain text */
            title: string;
            /** description: plain text; links of the notice are dropped */
            body: string;
            acknowledged: boolean;
            /** description: in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** Package */
        Package: {
            /** description: the name in paths; a reseller's own packages are stored as RESELLER_NAME */
            name: string;
            /** description: the name as its owner sees it */
            label: string;
            /** description: the reseller that created the package; null for the administrator's */
            owner: string | null;
            /** description: users on the package */
            users: number;
            templates: {
                web: string;
                backend: string;
                proxy: string;
                dns: string;
            };
            limits: {
                web_domains: number | null;
                web_aliases: number | null;
                dns_domains: number | null;
                dns_records: number | null;
                mail_domains: number | null;
                mail_accounts: number | null;
                databases: number | null;
                cron_jobs: number | null;
                disk_mb: number | null;
                bandwidth_mb: number | null;
                /** description: outgoing mails an hour per account */
                rate_limit: number;
                /** description: backups kept */
                backups: number;
            };
            /** description: cgroup limits, applied when the server has RESOURCES_LIMIT='yes' (values such as 50%, 100ms, 512M) */
            resources: {
                cpu_quota: string | null;
                cpu_quota_period: string | null;
                memory_limit: string | null;
                swap_limit: string | null;
            };
            shell: string;
            nameservers: string[];
            backups_incremental: boolean;
            /** description: What a reseller on this package may do (E11) */
            reseller: {
                /** description: customers a reseller on this package may have */
                users: number | null;
                /** description: packages it may assign, `*` for every visible one */
                packages: string[];
                /** description: whether resellers may assign this package */
                visible: boolean;
            };
            /** description: ports of the port registry (E12) */
            ports: number | null;
            node: {
                enabled: boolean;
                /** description: runtimes per user */
                versions: number | null;
                /** description: `lts`, `*` or a list of major versions */
                allowed: string;
                /** description: apps per user */
                apps: number | null;
            };
            docker: {
                enabled: boolean;
                /** description: apps per user */
                apps: number | null;
                /** description: CPUs per app */
                cpus: string | null;
                /** description: memory per app (512M, 2G) */
                memory: string | null;
            };
            app_processes: {
                /** description: app processes allowed (E42) */
                enabled: boolean;
                /** description: processes per user */
                max: number | null;
                /** description: memory per process (512M, 1G) */
                memory: string | null;
                /** description: CPUs per process */
                cpus: string | null;
            };
            php: {
                /** description: `*` (every installed version that has not reached its end of life) or a comma list of versions (E41) */
                versions: string;
                /** description: `*` or a comma list of PHP-FPM profiles */
                profiles: string;
                /** description: the profile of new web domains */
                default_profile: string;
            };
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** PanelPackage */
        PanelPackage: {
            /** description: `arcpanel`, `arcpanel-nginx` or `arcpanel-php`; runUpdates takes it as `package` */
            name: string;
            /** description: the installed version */
            version: string;
            arch: string;
            description: string;
            /** description: false when the archive has a newer version */
            up_to_date: boolean;
            /** description: when the installed version was built */
            built_at: string | null;
        };
        /** PhpExtension */
        PhpExtension: {
            /** description: the name the paths take, for example `redis` */
            name: string;
            /** description: the module name of phpenmod */
            module: string;
            /** description: the Debian package; null for a module that ships with PHP (on and off only) */
            package: string | null;
            /** description: `cache`, `database`, `image`, `format`, `network`, `security`, `async`, `debug` or `other` */
            group: string;
            /** description: required modules cannot be removed or turned off */
            required: boolean;
            /** description: extensions that cannot be enabled at the same time */
            conflicts: string[];
            /** description: a warning, for example for xdebug */
            note: string | null;
            /** description: false for a module of the server that the panel does not manage */
            catalog: boolean;
            installed: boolean;
            /** description: whether it can be installed for this version */
            available: boolean;
            /** description: enabled for PHP-FPM */
            fpm: boolean;
            /** description: enabled for the command line */
            cli: boolean;
        };
        /** PhpIni */
        PhpIni: {
            version: string;
            /** description: `fpm` or `cli` */
            sapi: string;
            /** description: the path of the file */
            file: string;
            /** description: bytes */
            size: number;
            /** description: `YYYY-MM-DD HH:MM:SS` */
            modified_at: string | null;
            /** description: The directives of the form: value, source (`file` or `default`,     PHP's built-in value), line in the file, and the number of web     domains whose profile sets their own value (PHP-FPM only).
             */
            values: {
                [key: string]: {
                    value: string;
                    source: string;
                    line: number | null;
                    profile_overrides: number;
                };
            };
            /** description: the file itself, with `?raw=1` */
            content?: string | null;
            /** description: warnings of the saved file */
            findings?: {
                line: number;
                level: string;
                directive: string;
                message: string;
            }[];
        };
        /** PhpIniBackup */
        PhpIniBackup: {
            /** description: the id the restore path takes, `YYYYmmdd-HHMMSS` */
            id: string;
            /** description: `YYYY-MM-DD HH:MM:SS` */
            created_at: string;
            /** description: bytes */
            size: number;
        };
        /** PhpProfile */
        PhpProfile: {
            name: string;
            description: string | null;
            /** description: `ondemand`, `dynamic` or `static` */
            pm: string;
            /** description: pm.max_children */
            max_children: number;
            /** description: pm.start_servers (dynamic) */
            start_servers: number | null;
            /** description: pm.min_spare_servers (dynamic) */
            min_spare: number | null;
            /** description: pm.max_spare_servers (dynamic) */
            max_spare: number | null;
            /** description: pm.max_requests; 0 never recycles a process */
            max_requests: number;
            /** description: pm.process_idle_timeout (ondemand), for example `10s` */
            idle_timeout: string | null;
            /** description: request_terminate_timeout, for example `300s` */
            request_terminate_timeout: string | null;
            /** description: PHP limits written as php_admin_value; null takes the value of php.ini. */
            limits: {
                memory_limit: string | null;
                upload_max_filesize: string | null;
                post_max_size: string | null;
                max_execution_time: number | null;
                max_input_vars: number | null;
            };
            /** description: one of the shipped profiles; `default` cannot be deleted */
            builtin: boolean;
            /** description: web domain pools that use it */
            domains: number;
            /** description: packages that allow it */
            packages: string[];
        };
        /** PhpProfileRequest description: POST /system/php/profiles and PUT /system/php/profiles/\{name\} (E41 §7.1).     The shape is checked here; the command checks the relations (spare     servers, upload limits) and answers with the first error.
         */
        PhpProfileRequest: {
            /** description: Lower-case letters, digits and `-`, up to 32 characters. Only when creating. */
            name: string;
            description?: string | null;
            /** description: `ondemand`, `dynamic` or `static`. enum: \{string\}
             */
            pm: "ondemand" | "dynamic" | "static";
            max_children: number;
            /** description: Dynamic only: min_spare ≤ start_servers ≤ max_spare ≤ max_children. */
            start_servers?: number | null;
            min_spare?: number | null;
            max_spare?: number | null;
            /** description: 0 never recycles a process. */
            max_requests: number;
            /** description: Ondemand only, for example `10s`. */
            idle_timeout?: string | null;
            /** description: For example `300s`; null for none. */
            request_terminate_timeout?: string | null;
            /** description: PHP limits written as php_admin_value; null takes the value of php.ini. */
            limits?: {
                /** description: A size such as `256M`, or `-1` for no limit. */
                memory_limit?: string | null;
                upload_max_filesize?: string | null;
                /** description: At least upload_max_filesize. */
                post_max_size?: string | null;
                max_execution_time?: number | null;
                max_input_vars?: number | null;
            } | null;
        };
        /** PhpVersion */
        PhpVersion: {
            /** description: for example `8.4` */
            version: string;
            installed: boolean;
            /** description: the version of the system `php` binary */
            default: boolean;
            /** description: web domains that use it, as `user/domain` */
            used_by: string[];
            /** description: `active`, `security` (security fixes only), `eol` (end of life) or `unknown` */
            status?: string;
            /** description: release date, `YYYY-MM-DD` */
            released?: string | null;
            /** description: end of active support, `YYYY-MM-DD` */
            active_until?: string | null;
            /** description: end of life, `YYYY-MM-DD` */
            eol?: string | null;
            /** description: whether the catalog allows new installs (7.4 and later) */
            installable?: boolean;
            /** description: whether the PHP repository of the server provides it */
            available?: boolean;
            /** description: modules enabled for PHP-FPM; 0 when not installed */
            extensions?: number;
        };
        PlanStep: {
            /** description: What the step does. */
            label: string;
            /** description: The v-* command of the step. */
            command: string;
        };
        /** Plugin */
        Plugin: {
            name: string;
            /** description: whether the plugin is installed */
            enabled: boolean;
        };
        /** description: The `plugins` tab of the server settings. */
        PluginsSettings: {
            app_installer: boolean;
            /** description: Whether each plugin is installed; setPlugin installs or removes one. */
            plugins: {
                filemanager: boolean;
                "web-terminal": boolean;
                cgroups: boolean;
                quota: boolean;
                firewall: boolean;
                "malware-scan": boolean;
            };
        };
        /** PortEntry description: One entry of the port registry: a single port or a free range of a user.
         */
        PortEntry: {
            /** description: `30001`, or `30010-30019` for a range. */
            port: string;
            start: number;
            end: number;
            size: number;
            /** enum: \{string\} */
            proto: "tcp" | "udp";
            /** description: The account that holds the port. */
            owner: string;
            /** description: `manual`, `node:<domain>` or `docker:<app>`; null for a free port or range. */
            app: string | null;
            assigned: boolean;
            /** description: Open to the internet in the registry (closed while the owner is suspended). */
            public: boolean;
            /** description: Whether the port may be opened to the internet. */
            public_ok: boolean;
            /** description: Id of the port's firewall rule, null without one. */
            rule: string | null;
            comment: string | null;
            suspended: boolean;
            /** description: Live state: nothing listens, loopback only, or all addresses. enum: \{string\}
             */
            listen: "no" | "local" | "any";
            created_at: string | null;
        };
        /** PortFinding description: A reconciliation finding of the port registry.
         */
        PortFinding: {
            /** enum: \{string\} */
            type: "orphan-socket" | "foreign-socket" | "exposed-private" | "missing-rule" | "stale-rule" | "unmanaged-rule" | "orphan-file" | "over-limit" | "orphan-web";
            title: string;
            user: string | null;
            port: string | null;
            proto: string | null;
            rule: string | null;
            detail: string;
        };
        /** description: The totals of a user's port pool and the server range; the port list is not paginated (E34 batch 4 §4.5). */
        PortListMeta: {
            user: string;
            /** description: The reseller or administrator whose pool gives and takes back ports; null for administrators. */
            owner: string | null;
            /** description: PORTS of the package (`unlimited` or a number). */
            limit: string;
            /** description: Ports in the pool. */
            allocated: number;
            /** description: Ports reserved or held by an app. */
            assigned: number;
            public: number;
            free: number;
            /** description: A reseller: ports of the reseller and its customers. */
            tree_total: number | null;
            /** description: A reseller: ports given to its customers. */
            tree_used: number | null;
            /** description: Whether the firewall is on; without it every listening port is reachable. */
            firewall: boolean;
            range: {
                start: number;
                end: number;
            };
        };
        /** PortRegistry description: The port registry of the server (Admin → Server → Ports).
         */
        PortRegistry: {
            range: {
                start: number;
                end: number;
            };
            /** description: FIREWALL_SYSTEM; null when the firewall is off and every listening port is reachable. */
            firewall: string | null;
            users: {
                user: string;
                owner: string | null;
                role: string;
                suspended: boolean;
                /** description: PORTS of the package (`unlimited` or a number). */
                limit: string;
                allocated: number;
                assigned: number;
                public: number;
                free: number;
                tree_total: number | null;
                tree_used: number | null;
            }[];
            entries: components["schemas"]["PortEntry"][];
            reserved: {
                port: string;
                start: number;
                end: number;
                /** description: `system`: a service of the panel (kept); `admin`: reserved by an administrator. enum: \{string\}
                 */
                kind: "system" | "admin";
                comment: string | null;
            }[];
            /** description: Sockets that listen in the server range. */
            sockets: {
                /** enum: \{string\} */
                proto: "tcp" | "udp";
                port: number;
                /** enum: \{string\} */
                scope: "local" | "any";
                uid: number | null;
                account: string | null;
            }[];
            findings: components["schemas"]["PortFinding"][];
        };
        /** PutUserSecretValueRequest description: PUT /users/\{user\}/secrets/\{name\}/value: the next version of a secret (E38).
         */
        PutUserSecretValueRequest: {
            /** description: The new value, 1 byte to 32 KiB; it is never returned. */
            value: string;
            /** description: Restart the running apps that reference the secret, so they read the new value. Default false. */
            restart?: boolean;
        };
        /** RegisterPortRequest */
        RegisterPortRequest: {
            user: string;
            port: number;
            /** enum: \{string\} */
            proto: "tcp" | "udp";
        };
        /** RenameFileRequest description: Body of `renameFile` (E34 batch 5 spec §4.2).
         */
        RenameFileRequest: {
            /** description: Entry relative to the home directory. */
            path: string;
            /** description: New name in the same folder: no slash, not `.` or `..`. */
            name: string;
        };
        /** ReplacePhpIniRequest description: PUT /system/php/versions/\{php\}/ini/\{sapi\} (E41 §6, §9): the whole file.
         */
        ReplacePhpIniRequest: {
            /** description: The new php.ini, at most 1 MiB. */
            content: string | null;
        };
        /** RequestMailLetsEncryptRequest description: POST /users/\{user\}/mail-domains/\{domain\}/letsencrypt.
         */
        RequestMailLetsEncryptRequest: {
            /** example: ecdsa-256 enum: \{string\}
             */
            key_algorithm?: "ecdsa-256" | "ecdsa-384" | "rsa";
        };
        /** description: The requests of the journal that share the id and that the key may see (E43 B4); the latest is returned. */
        RequestMeta: {
            /** description: How many requests carry the id: 1 unless a client reused it. */
            duplicates: number;
        };
        /** RequestPortsRequest */
        RequestPortsRequest: {
            count: number;
            reason?: string | null;
        };
        /** ReservePortRequest */
        ReservePortRequest: {
            port?: number | null;
            /** enum: \{string\} */
            proto: "tcp" | "udp";
            comment?: string | null;
        };
        /** RestartServerRequest description: POST /system/restart (E34 batch 6 spec D61): the host name of the server     confirms the restart. The controller compares it with the server's own.
         */
        RestartServerRequest: {
            /** description: The host name of the server, as `meta.hostname` of listServices names it. */
            confirm_hostname: string;
        };
        /** RestoreBackupRequest description: POST /users/\{user\}/backups/\{backup\}/restore.
         */
        RestoreBackupRequest: {
            web?: string[];
            dns?: string[];
            mail?: string[];
            db?: string[];
            udir?: string[];
            cron?: boolean;
        };
        /** RestoreSnapshotRequest description: POST /users/\{user\}/snapshots/\{snapshot\}/restore.
         */
        RestoreSnapshotRequest: {
            /** enum: \{string\} */
            type?: "web" | "dns" | "mail" | "db" | "cron";
            object?: string | null;
            path?: string;
        };
        /** RollbackUserSecretRequest description: POST /users/\{user\}/secrets/\{name\}/rollback: copy a kept version into a new one (E38).
         */
        RollbackUserSecretRequest: {
            /** description: A kept version (see `versions` of getSecret). */
            version: number;
            /** description: Restart the running apps that reference the secret. Default false. */
            restart?: boolean;
        };
        /** RunUpdatesRequest description: POST /system/updates (E34 batch 6 spec §5.4).
         */
        RunUpdatesRequest: {
            /** description: The package to update; every package when left out. enum: \{string|null\}
             */
            package?: "arcpanel" | "arcpanel-nginx" | "arcpanel-php" | null;
        };
        /** SaveFileRequest description: Body of `saveFile` (E34 batch 5 spec §4.2). `content` may span lines; a     NUL byte is refused, because binary content is out of scope (§8).
         */
        SaveFileRequest: {
            /** description: File relative to the home directory. */
            path: string;
            /** description: The new text, at most 2 MiB as UTF-8 (`413` above). Line endings are written as sent. */
            content: string | null;
            /** description: `hash` of the version read (readFile), or null to create a new file. A file that changed since answers `409` `E_INUSE`. */
            hash: string | null;
        };
        /** SearchGroup */
        SearchGroup: {
            /** enum: \{string\} */
            type: "users" | "web_domains" | "dns_zones" | "dns_records" | "mail_domains" | "mail_accounts" | "databases" | "cron_jobs";
            items: components["schemas"]["SearchResult"][];
        };
        /** SearchResult */
        SearchResult: {
            /** description: what matched: a domain, `record.domain`, `accountdomain:`, a database, a cron command or a user name */
            name: string;
            /** description: the user that owns the object (the user itself for a user) */
            owner: string;
            /** description: the zone of a DNS record, the domain of a mail account */
            parent: string | null;
            /** description: the object's path under /api/v2 */
            path: string;
        };
        /** description: A secret of the settings: whether one is stored. The value is never returned (D58). */
        SecretFlag: {
            set: boolean;
        };
        /** description: The `security` tab of the server settings. */
        SecuritySettings: {
            /** description: Read-only through the API (403 on a change). */
            API_SYSTEM: string;
            /** description: Read-only through the API (403 on a change). */
            API: string;
            /** description: Read-only through the API (403 on a change). */
            API_V1: string;
            /** description: Read-only through the API (403 on a change). */
            API_ALLOWED_IP: string;
            LOGIN_STYLE: string;
            INACTIVE_SESSION_TIMEOUT: string;
            POLICY_CSRF_STRICTNESS: string;
            POLICY_SYSTEM_PASSWORD_RESET: string;
            /** description: Read-only through the API (403 on a change). */
            POLICY_SYSTEM_PROTECTED_ADMIN: string;
            /** description: Read-only through the API (403 on a change). */
            POLICY_SYSTEM_HIDE_ADMIN: string;
            /** description: Read-only through the API (403 on a change). */
            POLICY_SYSTEM_HIDE_SERVICES: string;
            POLICY_USER_EDIT_DETAILS: string;
            POLICY_USER_EDIT_WEB_TEMPLATES: string;
            POLICY_USER_EDIT_DNS_TEMPLATES: string;
            POLICY_USER_VIEW_LOGS: string;
            POLICY_USER_DELETE_LOGS: string;
            POLICY_USER_VIEW_SUSPENDED: string;
            POLICY_BACKUP_SUSPENDED_USERS: string;
            POLICY_SYNC_ERROR_DOCUMENTS: string;
            POLICY_SYNC_SKELETON: string;
            ENFORCE_SUBDOMAIN_OWNERSHIP: string;
            POLICY_RESELLER_PACKAGE_SHELLS: string;
        };
        /** description: The server settings by tab (E34 batch 6 D58); `dns`, `mail` and `databases` are left out when the server does not run that system. */
        ServerSettings: {
            general: components["schemas"]["GeneralSettings"];
            web: components["schemas"]["WebSettings"];
            dns?: components["schemas"]["DnsSettings"];
            mail?: components["schemas"]["MailSettings"];
            databases?: components["schemas"]["DatabasesSettings"];
            backups: components["schemas"]["BackupsSettings"];
            ssl: components["schemas"]["SslSettings"];
            security: components["schemas"]["SecuritySettings"];
            plugins: components["schemas"]["PluginsSettings"];
            "white-label": components["schemas"]["WhiteLabelSettings"];
        };
        /** Service */
        Service: {
            /** description: the name the start, stop and restart paths take */
            name: string;
            /** description: what the service is, for example `web server` */
            system: string;
            running: boolean;
            /** description: CPU usage in percent */
            cpu: number;
            /** description: memory in MB */
            memory_mb: number;
            /** description: minutes since the service started */
            uptime_minutes: number;
        };
        /** description: The server the services run on; the service list is not paginated (E34 batch 6 §5.1). */
        ServiceListMeta: {
            /** description: The host name; restartServer takes it as `confirm_hostname`. */
            hostname: string;
            /** description: The distribution, for example `Ubuntu`. */
            os: string;
            /** description: For example `24.04`. */
            os_version: string;
            /** description: For example `x86_64`. */
            arch: string;
            arcpanel_version: string;
            /** description: The release channel of the panel. */
            release: string;
            uptime_minutes: number;
            /** description: The load averages of 1, 5 and 15 minutes. */
            load: number[];
        };
        /** ServiceLog */
        ServiceLog: {
            /** description: the service, as listServices names it */
            service: string;
            /** description: journal lines in `short-iso` form, the newest last */
            lines: string[];
        };
        /** ServiceStatus */
        ServiceStatus: {
            /** enum: \{string\} */
            kind: "cpu" | "mem" | "disk" | "net" | "web" | "dns" | "mail" | "db";
            /** description: the report as the command prints it */
            text: string;
        };
        /** SetAppProcessEnvRequest */
        SetAppProcessEnvRequest: {
            entries: {
                name: string;
                value?: string | null;
            }[];
        };
        /** SetBackupExclusionsRequest description: PUT /users/\{user\}/backup-exclusions.
         */
        SetBackupExclusionsRequest: {
            web?: string[];
            dns?: string[];
            mail?: string[];
            db?: string[];
            cron?: string[];
            user?: string[];
        };
        /** SetCronReportsRequest description: PUT /users/\{user\}/cron-reports.
         */
        SetCronReportsRequest: {
            enabled: boolean;
        };
        /** SetDatabaseHostPasswordRequest description: PUT /system/settings/databases/hosts/\{type\}/\{host\}/password (E34 batch 6     spec §5.7): the password of a database user on a MySQL host, as on the     page. The password reaches the command in a file and is never answered.
         */
        SetDatabaseHostPasswordRequest: {
            /** description: The database user, for example `root`. */
            user: string;
            /** description: The new password: 8 to 256 characters, no quotes and no backslash. */
            password: string;
        };
        /** SetDockerAppDomainRequest */
        SetDockerAppDomainRequest: {
            domain: string;
        };
        /** SetDockerAppEnvRequest */
        SetDockerAppEnvRequest: {
            vars: string[];
        };
        /** SetDockerAppLimitsRequest */
        SetDockerAppLimitsRequest: {
            cpus: string;
            memory_mb: number;
        };
        /** SetMailDomainRelayRequest description: PUT /users/\{user\}/mail-domains/\{domain\}/smtp-relay.
         */
        SetMailDomainRelayRequest: {
            /** description: The relay host. */
            host: string;
            /** description: Defaults to 587. */
            port?: number;
            /** example: relay-user */
            username?: string | null;
            /** description: Sent to the command and never returned. */
            password?: string | null;
        };
        /** SetMailDomainSslRequest description: PUT /users/\{user\}/mail-domains/\{domain\}/ssl. The certificate is required.
         */
        SetMailDomainSslRequest: {
            /** description: PEM of the certificate. */
            certificate: string;
            /** description: PEM of the private key. Required when this is the domain's first uploaded certificate. */
            key?: string | null;
            /** description: PEM of the certificate chain. */
            ca?: string | null;
        };
        /** SetNodeAppEnvRequest */
        SetNodeAppEnvRequest: {
            entries: {
                name: string;
                value?: string | null;
            }[];
        };
        /** SetNodeEnabledRequest description: PUT /users/\{user\}/node
         */
        SetNodeEnabledRequest: {
            enabled: boolean;
        };
        /** SetPhpExtensionRequest description: PUT /system/php/versions/\{php\}/extensions/\{name\} (E41 §9).
         */
        SetPhpExtensionRequest: {
            /** description: `true` installs the extension as the system task (`202`); an installed one stays. Removing is `DELETE`. enum: \{unknown\}
             */
            installed?: "yes" | "on" | "1" | 1 | "true" | true;
            /** description: Turn the module on or off for PHP-FPM. */
            fpm?: boolean;
            /** description: Turn the module on or off for the command line. */
            cli?: boolean;
        };
        /** SetPhpVersionsRequest description: PUT /system/settings/web/php (E34 batch 6 spec §5.7): the full list of     PHP versions the server should have.
         */
        SetPhpVersionsRequest: {
            /** description: Every PHP version to keep or install; an installed version left out is removed. */
            versions: string[];
        };
        /** SetPluginRequest description: PUT /system/settings/plugins/\{plugin\} (E34 batch 6 spec §5.7).
         */
        SetPluginRequest: {
            /** description: true installs the plugin, false removes it. */
            enabled: boolean;
        };
        /** SetPortPublicOkRequest */
        SetPortPublicOkRequest: {
            public_ok: boolean;
        };
        /** SetPortPublicRequest */
        SetPortPublicRequest: {
            public: boolean;
            /** description: Administrators only: link this existing firewall rule on the port instead of adding one (403 for anyone else). */
            rule?: number;
        };
        /** SetPortRangeRequest */
        SetPortRangeRequest: {
            start: number;
            end: number;
        };
        /** SetUpdateSettingsRequest description: PUT /system/updates/settings (E34 batch 6 spec §5.4): fields left out keep     their value.
         */
        SetUpdateSettingsRequest: {
            /** description: Update the panel packages every day (a cron job of the administrator). */
            auto_update?: boolean;
            /** description: Send an e-mail to the administrator after an update. */
            send_email?: boolean;
            /** description: Attach the log of the update to that e-mail. */
            send_log?: boolean;
        };
        /** SetWebDomainPhpRequest description: PUT /users/\{user\}/web-domains/\{domain\}/php (E41 §7.2, §9).
         */
        SetWebDomainPhpRequest: {
            /** description: An installed version the package allows, for example `8.4`; the current one when left out. */
            version?: string;
            /** description: A PHP-FPM profile the package allows; the current one when left out. */
            profile?: string;
        };
        /** Snapshot */
        Snapshot: {
            /** description: full restic snapshot id */
            id: string;
            /** description: short restic snapshot id */
            short_id: string;
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
            /** description: hostname recorded in the snapshot */
            hostname: string;
            /** description: backed-up paths */
            paths: string[];
            content: {
                web: string[];
                dns: string[];
                mail: string[];
                db: string[];
                udir: string[];
                cron: boolean;
            };
        };
        /** SnapshotFileEntry */
        SnapshotFileEntry: {
            name: string;
            /** description: path relative to the home directory */
            path: string;
            /** enum: \{string\} */
            type: "file" | "directory" | "link" | "other";
            size: number;
            /** description: octal mode */
            mode: string;
            owner: string;
            group: string;
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            modified_at: string | null;
            link_target: string | null;
            /** enum: \{string|null\} */
            link_type: "d" | "f" | "missing" | "o" | null;
            link_inside: boolean;
            mime: string | null;
            writable: boolean;
            valid_name: boolean;
        };
        /** SshKey */
        SshKey: {
            /** description: the key's comment; URL-encode it in paths */
            id: string;
            /** description: as `ssh-keygen -l` prints it, for example `SHA256:…` */
            fingerprint: string;
        };
        /** description: The `ssl` tab of the server settings. */
        SslSettings: {
            certificate: string;
            key: components["schemas"]["SecretFlag"];
            /** description: Read-only. */
            subject: string;
            /** description: Read-only. */
            aliases: string;
            /** description: Read-only. */
            issuer: string;
            /** description: Read-only. */
            not_before: string;
            /** description: Read-only. */
            not_after: string;
            /** description: Read-only. */
            signature: string;
            /** description: Read-only. */
            public_key: string;
        };
        /** StartAppProcessTaskRequest */
        StartAppProcessTaskRequest: {
            /** enum: \{string\} */
            task: "composer-install" | "migrate" | "pip-install" | "bundle-install" | "custom";
            command?: string | null;
        };
        /** StartDockerAppTaskRequest */
        StartDockerAppTaskRequest: {
            /** enum: \{string\} */
            action: "install" | "update" | "rollback" | "snapshot";
            version?: string | null;
        };
        /** StartMalwareScanRequest description: POST /users/\{user\}/malware/scans (E25 batch 1 spec §9).
         */
        StartMalwareScanRequest: {
            /** description: A web domain of the user; every web domain when left out. */
            domain?: string | null;
        };
        /** StartUploadRequest description: Body of `startUpload` (E34 batch 5 spec §4.3).
         */
        StartUploadRequest: {
            /** description: Folder relative to the home directory; the home directory when left out. */
            path?: string | null;
            /** description: Name of the file: no slash, not `.` or `..`. */
            name: string;
            /** description: Bytes of the whole file. */
            size: number;
            /** description: For a file of a folder upload: its path below `path`, ending in `name`; the missing folders are created when the upload finishes. */
            relative_path?: string | null;
            /** description: The file's modification time as the client knows it (for example Unix milliseconds). With the folder, the name and the size it finds the session to resume. */
            modified_at?: number | null;
        };
        /** StatsMonth */
        StatsMonth: {
            /** description: YYYY-MM */
            month: string;
            /** description: the package of the account at the time; empty in totals */
            package: string;
            /** description: Usage and quota in MB; the limit is null when unlimited. */
            disk_mb: {
                used: number;
                limit: number | null;
                web: number;
                mail: number;
                databases: number;
                /** description: the user's directories outside web, mail and databases */
                directories: number;
            };
            /** description: Traffic and its limit in MB; the limit is null when unlimited. */
            bandwidth_mb: {
                used: number;
                limit: number | null;
            };
            ip_addresses: number;
            /** description: accounts counted in server or tree totals; null for one account */
            users: number | null;
            web_domains: number;
            web_ssl: number;
            web_aliases: number;
            dns_domains: number;
            dns_records: number;
            mail_domains: number;
            mail_accounts: number;
            databases: number;
            cron_jobs: number;
            backups: number;
        };
        /** StoreAppProcessRequest */
        StoreAppProcessRequest: {
            domain: string;
            name: string;
            preset: string;
            start?: string | null;
            cwd?: string | null;
            memory_mb?: number | null;
            cpus?: string | null;
            /** enum: \{string|null\} */
            kind?: "web" | "worker" | null;
            template?: string | null;
        };
        /** StoreCronJobRequest description: POST /users/\{user\}/cron-jobs.
         */
        StoreCronJobRequest: {
            /** description: Five crontab fields, for example `*\/5 * * * *`. */
            schedule: string;
            command: string;
        };
        /** StoreDatabaseRequest description: POST /users/\{user\}/databases. Names are the short names, without the owner prefix.
         */
        StoreDatabaseRequest: {
            /** description: The database name without the owner prefix. */
            name: string;
            /** description: The database user without the owner prefix. */
            db_user: string;
            password: string;
            /** description: mysql or pgsql. The first type of the server when left out. */
            type?: string;
            /** description: A database host. The first one when left out. */
            host?: string;
            /** enum: \{string\} */
            charset?: "big5" | "dec8" | "cp850" | "hp8" | "koi8r" | "latin1" | "latin2" | "swe7" | "ascii" | "ujis" | "sjis" | "hebrew" | "tis620" | "euckr" | "koi8u" | "gb2312" | "greek" | "cp1250" | "gbk" | "latin5" | "armscii8" | "utf8" | "utf8mb4" | "ucs2" | "cp866" | "keybcs2" | "macce" | "macroman" | "cp852" | "latin7" | "cp1251" | "cp1256" | "cp1257" | "binary" | "geostd8" | "cp932" | "eucjpms";
            /** Format: email description: An address that receives the database settings.
             */
            send_credentials_to?: string | null;
        };
        /** StoreDnsRecordRequest description: POST /users/\{user\}/dns-zones/\{domain\}/records. The name is lowercased     and the type uppercased, as the command stores them.
         */
        StoreDnsRecordRequest: {
            /** description: The record name, `@` for the zone itself. */
            name: string;
            /** description: One of the DNS record types. enum: \{string\}
             */
            type: "A" | "AAAA" | "CAA" | "CNAME" | "DNSKEY" | "DS" | "IPSECKEY" | "KEY" | "MX" | "NS" | "PTR" | "SPF" | "SRV" | "TLSA" | "TXT";
            /** description: The record value. */
            value: string;
            /** description: MX and SRV only. */
            priority?: number | null;
            /** description: Seconds. Null or left out keeps the zone's TTL. */
            ttl?: number | null;
        };
        /** StoreDnsZoneRequest description: POST /users/\{user\}/dns-zones. The domain is lowercased and loses a leading "www.".
         */
        StoreDnsZoneRequest: {
            /** description: The zone name. */
            domain: string;
            /** description: One of the user's addresses; the first one when left out. */
            ip?: string;
            /** description: A DNS template. Needs the right to change templates. */
            template?: string | null;
            /** description: Name servers, one to eight. The user's own when left out. */
            nameservers?: string[];
            /** description: Sign the zone. Refused when the server has no DNSSEC. */
            dnssec?: boolean;
            /** description: Seconds. 14400 when left out. */
            ttl?: number;
            /** Format: date description: YYYY-MM-DD. One year from today when left out.
             */
            expiry?: string;
        };
        /** StoreDockerAppRequest */
        StoreDockerAppRequest: {
            slug: string;
            name: string;
            domain?: string | null;
            version?: string | null;
            vars?: string[] | null;
        };
        /** StoreFirewallBanRequest description: POST /system/firewall/bans (E34 batch 6 spec §5.3): the fields of the Ban     IP address page.
         */
        StoreFirewallBanRequest: {
            /** description: An IPv4 or IPv6 address, or a network in CIDR format. */
            ip: string;
            /** enum: \{string\} */
            chain: "SSH" | "WEB" | "FTP" | "DNS" | "MAIL" | "DB" | "ARCPANEL";
        };
        /** StoreFirewallIpsetRequest description: POST /system/firewall/ipsets (E34 batch 6 spec §5.3): the fields of the     Add IP list page.
         */
        StoreFirewallIpsetRequest: {
            name: string;
            /** description: A URL, `script:PATH` or a file on the server with one address or network per line. */
            source: string;
            /** enum: \{string\} */
            ip_version: "v4" | "v6";
            /** description: Whether the list is read again every day; off by default. */
            auto_update?: boolean;
        };
        /** StoreFirewallRuleRequest description: POST /system/firewall/rules (E34 batch 6 spec §5.3): the fields of the Add     rule page. `action` and `protocol` are uppercased and a numeric `port`     becomes text, as the commands take them; the commands check the formats     of the port and the address.
         */
        StoreFirewallRuleRequest: {
            /** enum: \{string\} */
            action: "DROP" | "ACCEPT";
            /** enum: \{string\} */
            protocol: "TCP" | "UDP" | "ICMP";
            /** description: A port, a range (`80-82`) or a list (`80,443`); `0` (the default) is every port. */
            port?: string;
            /** description: An address, a network in CIDR format, or `ipset:NAME` for an IPv4 IPset list. */
            source: string;
            comment?: string | null;
        };
        /** StoreIpRequest description: POST /system/ips (E34 batch 6 spec §5.2), the fields of the Add IP     address page. The controller checks that `interface` is one of the     server's and `owner` an account, after the role check.
         */
        StoreIpRequest: {
            ip: string;
            /** description: A netmask (`255.255.255.0`) or a prefix length. */
            netmask: string;
            /** description: One of listInterfaces. */
            interface: string;
            /** description: The account the address belongs to; the root administrator when left out. */
            owner?: string;
            /** description: Shared by every account (the default), or dedicated to `owner`. */
            shared?: boolean;
            /** description: The domain assigned to the address. */
            name?: string | null;
            /** description: The public address in front of this one (NAT). */
            nat?: string | null;
        };
        /** StoreMailAccountRequest description: POST /users/\{user\}/mail-domains/\{domain\}/accounts.
         */
        StoreMailAccountRequest: {
            /** description: The local part. */
            account: string;
            password: string;
            /** description: Megabytes, or null for unlimited. */
            quota_mb?: number | null;
            aliases?: string[];
            forwards?: string[];
            forward_only?: boolean;
            /** description: Messages per hour. Administrators only. */
            rate_limit?: number | null;
            /** Format: email description: An address that receives the account's settings.
             */
            send_credentials_to?: string | null;
        };
        /** StoreMailDomainRequest description: POST /users/\{user\}/mail-domains. The domain is lowercased and loses a leading "www.".
         */
        StoreMailDomainRequest: {
            /** description: The mail domain. */
            domain: string;
            /** description: Mark incoming spam. On when left out and the server has a spam filter. */
            antispam?: boolean;
            /** description: Scan incoming mail. On when left out and the server has an anti-virus. */
            antivirus?: boolean;
            /** description: Sign outgoing mail. On when left out. */
            dkim?: boolean;
        };
        /** StoreNodeAppRequest */
        StoreNodeAppRequest: {
            domain: string;
            start?: string | null;
            version?: string | null;
            port?: string | null;
            cwd?: string | null;
            instances?: number | null;
            template?: string | null;
            name?: string | null;
        };
        /** StorePackageRequest description: POST /packages: the name is required, every other field takes the value of the add form.
         */
        StorePackageRequest: {
            name: string;
            templates?: {
                web?: string;
                backend?: string;
                proxy?: string;
                dns?: string;
            };
            limits?: {
                rate_limit?: number;
                backups?: number;
                web_domains?: number | null;
                web_aliases?: number | null;
                dns_domains?: number | null;
                dns_records?: number | null;
                mail_domains?: number | null;
                mail_accounts?: number | null;
                databases?: number | null;
                cron_jobs?: number | null;
                disk_mb?: number | null;
                bandwidth_mb?: number | null;
            };
            resources?: {
                cpu_quota?: string | null;
                cpu_quota_period?: string | null;
                memory_limit?: string | null;
                swap_limit?: string | null;
            };
            shell?: string;
            nameservers?: string[];
            backups_incremental?: boolean;
            reseller?: {
                users?: number | null;
                packages?: string[];
                visible?: boolean;
            };
            ports?: number | null;
            node?: {
                enabled?: boolean;
                versions?: number | null;
                allowed?: string;
                apps?: number | null;
            };
            docker?: {
                enabled?: boolean;
                apps?: number | null;
                cpus?: string | null;
                memory?: string | null;
            };
            app_processes?: {
                enabled?: boolean;
                max?: number | null;
                memory?: string | null;
                cpus?: string | null;
            };
            php?: {
                versions?: string;
                profiles?: string;
                default_profile?: string;
            };
        };
        /** StoreUserRequest description: POST /users: the account of the create wizard (E11 spec §7.3). Role,     owner and login_disabled are an administrator's choices; for a reseller     the new user is always its own customer.
         */
        StoreUserRequest: {
            /** description: The login name: 2 to 30 of a-z, 0-9, dot, dash and underscore. */
            username: string;
            /** description: At least 8 characters with a lower-case and an upper-case letter and a digit. */
            password: string;
            /** Format: email */
            email: string;
            /** description: The full name. */
            name: string;
            /** description: A package the caller may assign (see GET /packages). */
            package: string;
            /** description: A language of the server; the server language when left out. */
            language?: string | null;
            role?: components["schemas"]["ApiRole"] | null;
            /** description: Administrators only: the administrator or a reseller that owns a new user. */
            owner?: string | null;
            /** description: Administrators only. */
            login_disabled?: boolean | null;
        };
        /** StoreWebDomainRequest description: POST /users/\{user\}/web-domains: the fields of the add page (web/add/web).     The domain is lowercased and loses a leading "www.".
         */
        StoreWebDomainRequest: {
            /** description: The domain name; IDNs are accepted as Unicode. */
            domain: string;
            /** description: One of the user's addresses (v-list-user-ips); the first one when left out. */
            ip?: string;
            /** description: Replace the default alias www.DOMAIN. */
            aliases?: string[];
            /** description: Also add a DNS zone for the domain, with the public address of the IP. */
            dns?: boolean;
            /** description: Also add a mail domain. */
            mail?: boolean;
            templates?: {
                /** description: A web template of the server (v-list-web-templates). */
                web?: string;
                /** description: A PHP-FPM backend template, on servers with a backend. */
                backend?: string;
                /** description: A proxy template, on servers with a proxy; it also turns the proxy on. */
                proxy?: string;
            };
            /** description: Turns the proxy in front of the web server on or off. */
            proxy?: boolean;
            /** description: Extensions the proxy serves itself. */
            proxy_extensions?: string[];
            /** description: The NGINX FastCGI cache, on servers where NGINX runs PHP-FPM. */
            fastcgi_cache?: {
                enabled?: boolean;
                /** description: How long a page is kept, such as 2m (the default), 1h or 1d. */
                duration?: string | null;
            };
            /** description: `auto` or a port of the owner's pool, for a template that takes an app port (E6). */
            backend_port?: string | null;
        };
        /** SystemPackage */
        SystemPackage: {
            /** description: the id the install and remove paths take */
            slug: string;
            name: string;
            summary: string;
            /** description: `runtime`, `media` or `tooling` */
            category: string;
            /** description: runtimes the entry provides to the templates, for example `python` */
            provides: string[];
            /** description: the distribution packages of the entry */
            packages: string[];
            /** description: whether the distribution release of the server has the packages */
            available: boolean;
            /** description: `installed`, `partial` or `missing` */
            status: string;
            /** description: `arcpanel` (installed by the panel, which may remove it) or `system` */
            source: string | null;
            /** description: the installed version */
            version: string | null;
            /** description: whether the archive has a newer version */
            upgradable: boolean;
            /** description: web domains whose template needs the entry, as `user/domain` */
            domains: string[];
            /** description: the number of those web domains */
            used_by: number;
        };
        /** Task */
        Task: {
            id: string;
            kind: string;
            status: string;
            /** description: set when the task has finished */
            exit_code: number | null;
            error: string | null;
            started_at: string | null;
            finished_at: string | null;
            queued_at: string | null;
            log: string;
            args: string | null;
            /** description: path under /api/v2 for the related resource */
            resource: string | null;
        };
        /** TransferFilesRequest description: Body of `copyFiles` and `moveFiles` (E34 batch 5 spec §4.2).
         */
        TransferFilesRequest: {
            /** description: Entries relative to the home directory. */
            paths: string[];
            /** description: Folder relative to the home directory; empty or null for the home directory. */
            destination: string | null;
            /** description: A name that exists in the destination: `fail` (default; `409` with `conflicts`), `skip`, `overwrite` or `rename` (first free "name (n).ext"). enum: \{string\}
             */
            on_conflict?: "fail" | "skip" | "overwrite" | "rename";
        };
        /** UpdateAppProcessRequest */
        UpdateAppProcessRequest: {
            start?: string;
            cwd?: string;
            memory_mb?: number;
            cpus?: string;
        };
        /** UpdateCronJobRequest description: PATCH /users/\{user\}/cron-jobs/\{id\}. Fields left out keep their value.
         */
        UpdateCronJobRequest: {
            schedule?: string;
            command?: string;
        };
        /** UpdateDatabaseRequest description: PATCH /users/\{user\}/databases/\{database\}. The user name is the short name.
         */
        UpdateDatabaseRequest: {
            db_user: string;
        };
        /** UpdateDnsRecordRequest description: PATCH /users/\{user\}/dns-zones/\{domain\}/records/\{id\}. The id does not change.     Fields left out keep their value.
         */
        UpdateDnsRecordRequest: {
            name?: string;
            /** enum: \{string\} */
            type?: "A" | "AAAA" | "CAA" | "CNAME" | "DNSKEY" | "DS" | "IPSECKEY" | "KEY" | "MX" | "NS" | "PTR" | "SPF" | "SRV" | "TLSA" | "TXT";
            value?: string;
            priority?: number | null;
            ttl?: number | null;
        };
        /** UpdateDnsZoneRequest description: PATCH /users/\{user\}/dns-zones/\{domain\}. Fields left out keep their value.     `soa` can only be changed here.
         */
        UpdateDnsZoneRequest: {
            ip?: string;
            template?: string | null;
            ttl?: number;
            /** description: The SOA record. */
            soa?: string;
            /** Format: date */
            expiry?: string;
            dnssec?: boolean;
        };
        /** UpdateFirewallRuleRequest description: PATCH /system/firewall/rules/\{rule\} (E34 batch 6 spec §5.3): the fields of     StoreFirewallRuleRequest, each optional; fields left out keep their value.
         */
        UpdateFirewallRuleRequest: {
            /** enum: \{string\} */
            action?: "DROP" | "ACCEPT";
            /** enum: \{string\} */
            protocol?: "TCP" | "UDP" | "ICMP";
            port?: string;
            source?: string;
            comment?: string | null;
        };
        /** UpdateIpRequest description: PATCH /system/ips/\{ip\} (E34 batch 6 spec §5.2): fields left out keep     their value; a null or empty `name` or `nat` removes it. The controller     checks that `owner` is an account.
         */
        UpdateIpRequest: {
            owner?: string;
            shared?: boolean;
            name?: string | null;
            nat?: string | null;
        };
        /** UpdateMailAccountRequest description: PATCH /users/\{user\}/mail-domains/\{domain\}/accounts/\{account\}.     Only the tabs whose fields are sent are planned.
         */
        UpdateMailAccountRequest: {
            quota_mb?: number | null;
            aliases?: string[];
            forwards?: string[];
            forward_only?: boolean;
            /** description: Discard incoming mail. Refused together with forwards. */
            discard_all?: boolean;
            /** description: The autoreply text, or null to turn it off. */
            autoreply?: string | null;
            rate_limit?: number | null;
        };
        /** UpdateMailDomainRequest description: PATCH /users/\{user\}/mail-domains/\{domain\}. Fields left out keep their value.
         */
        UpdateMailDomainRequest: {
            antispam?: boolean;
            antivirus?: boolean;
            dkim?: boolean;
            reject?: boolean;
            /** description: An address, or null to deliver nothing for unknown accounts. */
            catchall?: string | null;
            /** description: A webmail client the server has, or null to turn webmail off. */
            webmail?: string | null;
            /** description: Messages per hour. Administrators only. */
            rate_limit?: number | null;
        };
        /** UpdateNodeAppRequest */
        UpdateNodeAppRequest: {
            start?: string;
            cwd?: string;
            version?: string;
            instances?: number;
            memory_mb?: number;
        };
        /** UpdatePackageRequest description: PATCH /packages/\{package\}: the fields left out keep their value.
         */
        UpdatePackageRequest: {
            name?: string;
            templates?: {
                web?: string;
                backend?: string;
                proxy?: string;
                dns?: string;
            };
            limits?: {
                rate_limit?: number;
                backups?: number;
                web_domains?: number | null;
                web_aliases?: number | null;
                dns_domains?: number | null;
                dns_records?: number | null;
                mail_domains?: number | null;
                mail_accounts?: number | null;
                databases?: number | null;
                cron_jobs?: number | null;
                disk_mb?: number | null;
                bandwidth_mb?: number | null;
            };
            resources?: {
                cpu_quota?: string | null;
                cpu_quota_period?: string | null;
                memory_limit?: string | null;
                swap_limit?: string | null;
            };
            shell?: string;
            nameservers?: string[];
            backups_incremental?: boolean;
            reseller?: {
                users?: number | null;
                packages?: string[];
                visible?: boolean;
            };
            ports?: number | null;
            node?: {
                enabled?: boolean;
                versions?: number | null;
                allowed?: string;
                apps?: number | null;
            };
            docker?: {
                enabled?: boolean;
                apps?: number | null;
                cpus?: string | null;
                memory?: string | null;
            };
            app_processes?: {
                enabled?: boolean;
                max?: number | null;
                memory?: string | null;
                cpus?: string | null;
            };
            php?: {
                versions?: string;
                profiles?: string;
                default_profile?: string;
            };
        };
        /** UpdatePhpIniValuesRequest description: PATCH /system/php/versions/\{php\}/ini/\{sapi\} (E41 §6.2, §9): directives of     the php.ini form.
         */
        UpdatePhpIniValuesRequest: {
            /** description: Directives of the form and their new values, for example     `\{"memory_limit": "256M", "display_errors": false\}`. Switches take     booleans, `disable_functions` a list of function names.
             */
            values: {
                [key: string]: string | boolean | string[];
            };
        };
        /** UpdateServerSettingsRequest description: PATCH /system/settings/\{tab\} (E34 batch 6 spec §5.7, D58): the fields of     one tab, each optional; fields left out keep their value. Before any     validation, in this order: administrators only (`403`), a tab whose system     is not installed `404`, the read-only `dns` tab `403`, a field the API     never changes (the API switches and the protection group of D58,     phpMyAdmin single sign-on and the logo of D23) `403` naming it, a field     the tab does not take `422`.
         */
        UpdateServerSettingsRequest: {
            hostname?: string;
            timezone?: string;
            language?: string;
            language_all?: boolean;
            theme?: string;
            user_theme?: boolean;
            debug?: boolean;
            experimental?: boolean;
            php_default?: string;
            webmail_alias?: string;
            webmail_port?: number | null;
            /** enum: \{string\} */
            webmail_link?: "port" | "domain";
            relay?: boolean;
            relay_host?: string;
            relay_port?: number;
            relay_user?: string | null;
            relay_password?: string;
            pma_alias?: string;
            pga_alias?: string;
            db_admin_port?: number | null;
            local?: boolean;
            /** enum: \{string\} */
            mode?: "gzip" | "zstd";
            level?: number;
            remote?: boolean;
            /** enum: \{string\} */
            remote_type?: "ftp" | "sftp" | "b2" | "rclone";
            host?: string | null;
            port?: number | null;
            username?: string | null;
            password?: string;
            path?: string | null;
            bucket?: string | null;
            key_id?: string | null;
            incremental?: boolean;
            repo?: string;
            snapshots?: number;
            keep_daily?: number;
            keep_weekly?: number;
            keep_monthly?: number;
            keep_yearly?: number;
            certificate?: string;
            key?: string;
            /** enum: \{string\} */
            LOGIN_STYLE?: "default" | "old";
            INACTIVE_SESSION_TIMEOUT?: number;
            /** enum: \{string\} */
            POLICY_CSRF_STRICTNESS?: "0" | "1" | "2";
            /** enum: \{string\} */
            POLICY_SYSTEM_PASSWORD_RESET?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_USER_EDIT_DETAILS?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_USER_EDIT_WEB_TEMPLATES?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_USER_EDIT_DNS_TEMPLATES?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_USER_VIEW_LOGS?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_USER_DELETE_LOGS?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_USER_VIEW_SUSPENDED?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_BACKUP_SUSPENDED_USERS?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_SYNC_ERROR_DOCUMENTS?: "yes" | "no";
            /** enum: \{string\} */
            POLICY_SYNC_SKELETON?: "yes" | "no";
            /** enum: \{string\} */
            ENFORCE_SUBDOMAIN_OWNERSHIP?: "yes" | "no";
            POLICY_RESELLER_PACKAGE_SHELLS?: string;
            app_installer?: boolean;
            APP_NAME?: string;
            TITLE?: string;
            SUBJECT_EMAIL?: string;
            FROM_NAME?: string | null;
            /** Format: email */
            FROM_EMAIL?: string | null;
            /** enum: \{string\} */
            HIDE_DOCS?: "yes" | "no";
        };
        /** UpdateSettings */
        UpdateSettings: {
            /** description: the panel packages are updated every day */
            auto_update: boolean;
            /** description: the administrator gets an e-mail after an update */
            send_email: boolean;
            /** description: that e-mail carries the log of the update */
            send_log: boolean;
        };
        /** UpdateUserRequest description: PATCH /users/\{user\}: the General tab without the password (PUT     /users/\{user\}/password), and the Name servers, Security and     Administration tabs (E34 batch 6 D63); fields left out keep their value.
         */
        UpdateUserRequest: {
            /** description: The full name. */
            name?: string;
            /** Format: email */
            email?: string;
            language?: string;
            /** description: 2 to 8 host names. Administrators and resellers for their customers, an administrator for itself. */
            nameservers?: string[];
            /** description: The IPv4 addresses the login is allowed from, compared exactly (the user record takes no networks and no IPv6); null drops the restriction. */
            allowed_ips?: string[] | null;
            /** description: Administrators, not for their own account. */
            login_disabled?: boolean;
            /** description: Administrators, never for the root administrator or themselves. */
            role?: components["schemas"]["ApiRole"];
            /** description: Administrators: the root administrator or a reseller that owns a user. */
            owner?: string;
            /** description: Administrators: a shell installed on the server (`nologin` without SSH). */
            shell?: string;
            /** description: Administrators: a PHP version installed on the server, for the command line. */
            php_cli?: string;
        };
        /** UpdateUserSecretRequest description: PATCH /users/\{user\}/secrets/\{name\}: the description of a secret (E38).
         */
        UpdateUserSecretRequest: {
            /** description: At most 255 characters, without quotes, `$`, backquote, backslash or `|`; empty removes it. */
            description: string | null;
        };
        /** UpdateWebDomainRequest description: PATCH /users/\{user\}/web-domains/\{domain\}: the fields of the General tab     (IP address, document root) and of the Advanced tab; the fields left out     keep their value. Aliases have their own operations.
         */
        UpdateWebDomainRequest: {
            /** description: One of the user's addresses (v-list-user-ips). */
            ip?: string;
            /** description: Serve the folder of another domain of the user; null serves the domain's own public_html. */
            custom_document_root?: {
                domain?: string;
                /** description: A folder below that domain's public_html. */
                folder?: string | null;
            } | null;
            templates?: {
                /** description: A web template of the server (v-list-web-templates). */
                web?: string;
                /** description: A PHP-FPM backend template, on servers with a backend. */
                backend?: string;
                /** description: A proxy template, on servers with a proxy; it also turns the proxy on. */
                proxy?: string;
            };
            /** description: Turns the proxy in front of the web server on or off. */
            proxy?: boolean;
            /** description: Extensions the proxy serves itself. */
            proxy_extensions?: string[];
            /** description: The NGINX FastCGI cache, on servers where NGINX runs PHP-FPM. */
            fastcgi_cache?: {
                enabled?: boolean;
                /** description: How long a page is kept, such as 2m (the default), 1h or 1d. */
                duration?: string | null;
            };
            /** description: `auto` or a port of the owner's pool, for a template that takes an app port (E6). */
            backend_port?: string | null;
        };
        /** User */
        User: {
            /** description: the login name */
            username: string;
            /** description: the full name */
            name: string;
            /** description: the contact e-mail */
            email: string;
            role: components["schemas"]["ApiRole"];
            /** description: the reseller or administrator that owns the user; null for administrators */
            owner: string | null;
            package: string;
            language: string;
            /** description: the login shell (nologin without SSH) */
            shell: string;
            suspended: boolean;
            login_disabled: boolean;
            two_factor: boolean;
            nameservers: string[];
            /** description: the addresses or networks the login is allowed from; null without a restriction */
            allowed_ips: string[] | null;
            /** description: the PHP version of the command line; null for the server's default */
            php_cli: string | null;
            limits: {
                web_domains: number | null;
                dns_domains: number | null;
                mail_domains: number | null;
                mail_accounts: number | null;
                databases: number | null;
                cron_jobs: number | null;
                disk_mb: number | null;
                bandwidth_mb: number | null;
            };
            usage: {
                web_domains: number;
                dns_domains: number;
                mail_domains: number;
                mail_accounts: number;
                databases: number;
                cron_jobs: number;
                disk_mb: number;
                bandwidth_mb: number;
            };
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** UserPackageRequest description: PUT /users/\{user\}/package
         */
        UserPackageRequest: {
            /** description: A package the caller may assign (see GET /packages). */
            package: string;
        };
        /** UserPasswordRequest description: PUT /users/\{user\}/password
         */
        UserPasswordRequest: {
            /** description: At least 8 characters with a lower-case and an upper-case letter and a digit. */
            password: string;
        };
        /** UserSecret */
        UserSecret: {
            /** description: the path name, for example `/shop/db_password` */
            name: string;
            description: string;
            /** description: the current version */
            version: number;
            /** description: 8 hex characters of a keyed hash of the value: equal values of one user have equal fingerprints */
            fingerprint: string;
            /** description: what an app environment writes to use the secret */
            reference: string;
            /** description: date and time of the current version, server time */
            updated_at: string;
            versions: unknown[];
            used_by: {
                type: string;
                id: string;
            }[];
            used_by_count: number;
        };
        /** WebDomain */
        WebDomain: {
            domain: string;
            /** description: the owner */
            user: string;
            /** description: the server address the domain is bound to (without its NAT address) */
            ip: string;
            aliases: string[];
            /** description: the folder the domain serves */
            document_root: string;
            /** description: The folder of another domain of the same user that this domain serves; null for its own public_html. */
            custom_document_root: {
                domain: string;
                /** description: a folder below its public_html, '' for public_html itself */
                folder: string;
            } | null;
            templates: {
                web: string;
                /** description: null without a PHP-FPM backend */
                backend: string | null;
                /** description: null with the proxy off */
                proxy: string | null;
            };
            /** description: extensions the proxy serves itself */
            proxy_extensions: string[];
            fastcgi_cache: {
                enabled: boolean;
                /** description: how long NGINX keeps a page, such as 2m */
                duration: string | null;
            };
            ssl: {
                enabled: boolean;
                /** description: the certificate comes from Let's Encrypt */
                letsencrypt: boolean;
                /** description: HTTP is redirected to HTTPS */
                force: boolean;
                hsts: boolean;
                /** description: public_html for HTTP and HTTPS, or private/ for HTTPS enum: \{string\}
                 */
                home: "same" | "single";
                /** description: the key type of a Let's Encrypt certificate enum: \{string\}
                 */
                key_algorithm: "ecdsa-256" | "ecdsa-384" | "rsa";
                /** description: The installed certificate, null without SSL; only part of a single domain. */
                certificate?: {
                    subject: string;
                    /** description: the names it covers */
                    names: string[];
                    issuer: string;
                    /** description: start of validity, UTC, YYYY-MM-DDTHH:MM:SSZ */
                    not_before: string | null;
                    /** description: end of validity, UTC, YYYY-MM-DDTHH:MM:SSZ */
                    not_after: string | null;
                } | null;
            };
            /** description: Where every request is redirected; null without a redirect. */
            redirect: {
                url: string;
                code: number;
            } | null;
            /** description: the statistics engine, null without statistics */
            stats: string | null;
            ftp_accounts: {
                username: string;
                path: string;
            }[];
            suspended: boolean;
            disk_mb: number;
            bandwidth_mb: number;
            /** description: the app port of the domain's template (E6); null when the template takes none */
            backend_port?: number | null;
            /** description: creation time in the server's time zone, YYYY-MM-DDTHH:MM:SS */
            created_at: string | null;
        };
        /** WebDomainAliasRequest description: POST /users/\{user\}/web-domains/\{domain\}/aliases: one more name of the domain, lowercased.
         */
        WebDomainAliasRequest: {
            /** description: A host name such as www.example.com, or a wildcard such as *.example.com. */
            alias: string;
        };
        /** description: The log that was read and the number of lines asked for (E37 spec §4.1). */
        WebDomainLogMeta: {
            /** enum: \{string\} */
            type: "error" | "access";
            lines: number;
        };
        /** WebDomainPhp */
        WebDomainPhp: {
            /** description: the PHP version; null for a domain without PHP (`no-php`) */
            version: string | null;
            /** description: the backend template */
            backend_template: string;
            /** description: the PHP-FPM profile of the pool */
            profile: string;
            /** description: false when the backend template has no profile line, so the pool keeps its own settings */
            profile_applied: boolean;
            /** description: Whether the package allows the domain's version and profile; a     value the package no longer allows stays but cannot be chosen again.
             */
            allowed: {
                version: boolean;
                profile: boolean;
            };
            /** description: the package of the owner */
            package: string;
            /** description: the profile of new web domains of the package */
            default_profile: string;
            /** description: installed versions the package allows */
            versions: {
                version: string;
                status: string;
                eol: string | null;
            }[];
            /** description: profiles the package allows */
            profiles: string[];
            /** description: memory_limit, upload_max_filesize, post_max_size, max_execution_time and max_input_vars     with their source: `profile` or `php.ini`.
             */
            effective: {
                [key: string]: {
                    value: string | null;
                    source: string;
                };
            };
        };
        /** WebDomainSslRequest description: PUT /users/\{user\}/web-domains/\{domain\}/ssl: an uploaded certificate, or     forced HTTPS and HSTS alone for the certificate the domain has.
         */
        WebDomainSslRequest: {
            /** description: The certificate (PEM); left out, the domain keeps its certificate, Let's Encrypt included. */
            certificate?: string | null;
            /** description: Its private key (PEM); required with a first certificate, left out it keeps the current key. */
            key?: string | null;
            /** description: The intermediate certificates (PEM). */
            ca?: string | null;
            /** description: Redirect HTTP to HTTPS; left out it keeps its value. */
            force?: boolean;
            /** description: Send Strict-Transport-Security; left out it keeps its value. */
            hsts?: boolean;
        };
        /** description: The `web` tab of the server settings. */
        WebSettings: {
            /** description: Read-only. */
            web_system: string | null;
            /** description: Read-only. */
            proxy_system: string | null;
            /** description: Read-only. */
            backend: string | null;
            php_default: string | null;
            php_versions: components["schemas"]["PhpVersion"][];
        };
        /** description: The `white-label` tab of the server settings. */
        WhiteLabelSettings: {
            APP_NAME: string;
            TITLE: string;
            SUBJECT_EMAIL: string;
            FROM_NAME: string;
            FROM_EMAIL: string;
            HIDE_DOCS: string;
            /** description: Read-only through the API (403 on a change). */
            custom_logo: boolean;
        };
    };
    responses: {
        /** description: The access key is missing, unknown or wrong (`E_UNAUTHENTICATED`). */
        Unauthenticated: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: The API is off for this key (`E_API_DISABLED`), the role or a permission set refuses the call (`E_FORBIDDEN`), or the owner is suspended (`E_SUSPENDED`). */
        Forbidden: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: No such object in the scope of the key (`E_NOTEXIST`). */
        NotFound: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: The task result is no longer kept (`E_GONE`). */
        Gone: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: The object exists or is in use (`E_EXISTS`, `E_INUSE`). */
        Conflict: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: The file or the content is larger than the limit of the operation (`E_LIMIT`). */
        TooLarge: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: The request is invalid (`E_VALIDATION` with `fields`, or a command refused an argument), or a package limit is reached (`E_LIMIT`). */
        ValidationFailed: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: Too many requests (`E_RATE_LIMIT`); `Retry-After` names the seconds to wait. */
        TooManyRequests: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: A command failed on the server. */
        ServerError: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: The service is disabled or the server is too busy (`E_DISABLED`, `E_LA`). */
        Unavailable: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** description: The panel has too little space to stage the data now (`E_DISK`). */
        InsufficientStorage: {
            headers: {
                "X-Request-Id": components["headers"]["RequestId"];
                "ArcPanel-Version": components["headers"]["Version"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: never;
    requestBodies: never;
    headers: {
        /** description: The id of the request: the client's X-Request-Id, or a new one. */
        RequestId: string;
        /** description: Version of the panel. */
        Version: string;
        /** description: Seconds to wait before the next request. */
        RetryAfter: number;
        /** description: URL of the resource (201) or of the resource to poll (202). */
        Location: string;
        /** description: Task monitor URL (`rel="monitor"`) for `GET /tasks/\{id\}`. */
        Link: string;
    };
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    listAccessKeySets: {
        parameters: {
            query?: {
                /** description: The owner of the keys to create. */
                user?: string;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `AccessKeySet` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AccessKeySet"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listAllBackups: {
        parameters: {
            query?: {
                /** description: One user in the scope of the key; the list then holds only that user. A user outside the scope answers 404. */
                user?: string;
                /** description: ISO 8601 time, UTC without an offset: only the users whose objects of this kind changed at or after it, each with all its objects. Use the `meta.as_of` of the previous first page. */
                updated_since?: string;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Backup` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Backup"][];
                        meta: components["schemas"]["CrossUserListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listAllCronJobs: {
        parameters: {
            query?: {
                /** description: One user in the scope of the key; the list then holds only that user. A user outside the scope answers 404. */
                user?: string;
                /** description: ISO 8601 time, UTC without an offset: only the users whose objects of this kind changed at or after it, each with all its objects. Use the `meta.as_of` of the previous first page. */
                updated_since?: string;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `CronJob` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["CronJob"][];
                        meta: components["schemas"]["CrossUserListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listAllDatabases: {
        parameters: {
            query?: {
                /** description: One user in the scope of the key; the list then holds only that user. A user outside the scope answers 404. */
                user?: string;
                /** description: ISO 8601 time, UTC without an offset: only the users whose objects of this kind changed at or after it, each with all its objects. Use the `meta.as_of` of the previous first page. */
                updated_since?: string;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Database` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Database"][];
                        meta: components["schemas"]["CrossUserListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listDockerCatalog: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `DockerCatalogEntry` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerCatalogEntry"][];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getDockerCatalogApp: {
        parameters: {
            query?: {
                version?: string | null;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DockerCatalogApp` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerCatalogApp"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getMalwareSummary: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `MalwareSummary` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MalwareSummary"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getMe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Me` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Me"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listAllNodeApps: {
        parameters: {
            query?: {
                /** description: One user in the scope of the key; the list then holds only that user. A user outside the scope answers 404. */
                user?: string;
                /** description: ISO 8601 time, UTC without an offset: only the users whose objects of this kind changed at or after it, each with all its objects. Use the `meta.as_of` of the previous first page. */
                updated_since?: string;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `NodeApp` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"][];
                        meta: components["schemas"]["CrossUserListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listNotifications: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Notification` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Notification"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteAllNotifications: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    acknowledgeAllNotifications: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteNotification: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    acknowledgeNotification: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listPackages: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Package` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Package"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createPackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StorePackageRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Package` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Package"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getPackage: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                package: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Package` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Package"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deletePackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                package: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updatePackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                package: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdatePackageRequest"];
            };
        };
        responses: {
            /** description: `Package`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Package"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    copyPackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                package: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CopyPackageRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Package` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Package"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getRequest: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `ApiRequest` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ApiRequest"];
                        meta: components["schemas"]["RequestMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    search: {
        parameters: {
            query: {
                /** description: The text to find, 2 to 100 characters. */
                q: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `SearchGroup` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["SearchGroup"][];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listStats: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `StatsMonth` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["StatsMonth"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getDockerEngine: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DockerEngine` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerEngine"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    installDockerEngine: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listFirewallBans: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `FirewallBan` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallBan"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createFirewallBan: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreFirewallBanRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `FirewallBan` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallBan"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteFirewallBan: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                chain: string;
                ip: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listFirewallIpsets: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `FirewallIpset` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallIpset"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createFirewallIpset: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreFirewallIpsetRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `FirewallIpset` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallIpset"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteFirewallIpset: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listFirewallRules: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `FirewallRule` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallRule"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createFirewallRule: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreFirewallRuleRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `FirewallRule` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallRule"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getFirewallRule: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                rule: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `FirewallRule` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallRule"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteFirewallRule: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                rule: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateFirewallRule: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                rule: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateFirewallRuleRequest"];
            };
        };
        responses: {
            /** description: `FirewallRule`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallRule"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    moveFirewallRule: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                rule: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MoveFirewallRuleRequest"];
            };
        };
        responses: {
            /** description: `FirewallRule`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    /** description: The path of the moved rule under its new id (E34 batch 6 D59); absent with `dry_run`. */
                    "Content-Location"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallRule"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    suspendFirewallRule: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                rule: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `FirewallRule`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallRule"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendFirewallRule: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                rule: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `FirewallRule`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FirewallRule"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listGraphs: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Graph` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Graph"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getGraph: {
        parameters: {
            query?: {
                /** description: The time span of the series: a day (default), a week, a month, a year, two or three years. */
                period?: "daily" | "weekly" | "monthly" | "yearly" | "biennially" | "triennially";
            };
            header?: never;
            path: {
                graph: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `GraphData` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["GraphData"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listInterfaces: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `NetworkInterface` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NetworkInterface"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listIps: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Ip` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Ip"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createIp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreIpRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Ip` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Ip"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    refreshIps: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of items; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: string[];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getIp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                ip: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Ip` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Ip"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteIp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                ip: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateIp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                ip: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateIpRequest"];
            };
        };
        responses: {
            /** description: `Ip`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Ip"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listSystemPackages: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `SystemPackage` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["SystemPackage"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    installSystemPackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    removeSystemPackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listPhpProfiles: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `PhpProfile` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpProfile"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createPhpProfile: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PhpProfileRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `PhpProfile` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpProfile"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getPhpProfile: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                profile: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `PhpProfile` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpProfile"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    updatePhpProfile: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                profile: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PhpProfileRequest"];
            };
        };
        responses: {
            /** description: `PhpProfile`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpProfile"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deletePhpProfile: {
        parameters: {
            query?: {
                force?: boolean;
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                profile: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listPhpVersions: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `PhpVersion` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpVersion"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getPhpVersion: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                php: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `PhpVersion` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpVersion"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    installPhpVersion: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                php: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    removePhpVersion: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                php: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listPhpExtensions: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                php: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `PhpExtension` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpExtension"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setPhpExtension: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                php: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SetPhpExtensionRequest"];
            };
        };
        responses: {
            /** description: `PhpExtension`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpExtension"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    removePhpExtension: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                php: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getPhpIni: {
        parameters: {
            query?: {
                raw?: boolean;
            };
            header?: never;
            path: {
                php: string;
                sapi: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `PhpIni` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpIni"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    replacePhpIni: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                php: string;
                sapi: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReplacePhpIniRequest"];
            };
        };
        responses: {
            /** description: `PhpIni`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpIni"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updatePhpIniValues: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                php: string;
                sapi: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePhpIniValuesRequest"];
            };
        };
        responses: {
            /** description: `PhpIni`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpIni"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listPhpIniBackups: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                php: string;
                sapi: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `PhpIniBackup` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpIniBackup"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    restorePhpIniBackup: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                php: string;
                sapi: string;
                backup: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `PhpIni`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpIni"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getPortRegistry: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `PortRegistry` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortRegistry"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    adoptPortRule: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AdoptPortRuleRequest"];
            };
        };
        responses: {
            /** description: `PortEntry`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    allocatePorts: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AllocatePortsRequest"];
            };
        };
        responses: {
            /** description: The ports of the account with the totals of its pool; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"][];
                        meta: components["schemas"]["PortListMeta"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    closePortRule: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClosePortRuleRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setPortRange: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetPortRangeRequest"];
            };
        };
        responses: {
            /** description: `PortRegistry`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortRegistry"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    registerPort: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RegisterPortRequest"];
            };
        };
        responses: {
            /** description: The ports of the account with the totals of its pool; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"][];
                        meta: components["schemas"]["PortListMeta"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    repairPorts: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The findings left after the repair; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortFinding"][];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    addReservedPorts: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AddReservedPortsRequest"];
            };
        };
        responses: {
            /** description: `PortRegistry`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortRegistry"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteReservedPorts: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                /** description: A port (`30005`) or a range (`30010-30019`). */
                range: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    restartServer: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RestartServerRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listServices: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Service` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Service"][];
                        meta: components["schemas"]["ServiceListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getServiceStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                kind: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `ServiceStatus` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServiceStatus"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getServiceLogs: {
        parameters: {
            query?: {
                /** description: Number of lines to return (1–500). Defaults to 100. */
                lines?: number;
            };
            header?: never;
            path: {
                service: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `ServiceLog` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServiceLog"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    restartService: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                service: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Service`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Service"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    startService: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                service: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Service`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Service"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    stopService: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                service: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Service`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Service"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getServerSettings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The allow-listed fields of each tab the server has. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["ServerSettings"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setDatabaseHostPassword: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                type: string;
                host: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetDatabaseHostPasswordRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setPlugin: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                plugin: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetPluginRequest"];
            };
        };
        responses: {
            /** description: `Plugin`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Plugin"];
                    } | components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setPhpVersions: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetPhpVersionsRequest"];
            };
        };
        responses: {
            /** description: Array of `PhpVersion`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PhpVersion"][];
                    } | components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateServerSettings: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                tab: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateServerSettingsRequest"];
            };
        };
        responses: {
            /** description: The tab as getServerSettings shows it; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["GeneralSettings"] | components["schemas"]["WebSettings"] | components["schemas"]["MailSettings"] | components["schemas"]["DatabasesSettings"] | components["schemas"]["BackupsSettings"] | components["schemas"]["SslSettings"] | components["schemas"]["SecuritySettings"] | components["schemas"]["PluginsSettings"] | components["schemas"]["WhiteLabelSettings"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listSystemTasks: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Task` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"][];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listUpdates: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `PanelPackage` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PanelPackage"][];
                        meta: components["schemas"]["UpdateSettings"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    runUpdates: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RunUpdatesRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setUpdateSettings: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SetUpdateSettingsRequest"];
            };
        };
        responses: {
            /** description: `UpdateSettings`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["UpdateSettings"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getTask: {
        parameters: {
            query?: {
                lines?: number;
            };
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Task` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            410: components["responses"]["Gone"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listUsers: {
        parameters: {
            query?: {
                /** description: Only users of this role. */
                role?: components["schemas"]["ApiRole"] | null;
                /** description: Administrators: only the customers of this reseller (or of the administrator). */
                owner?: string | null;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `User` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["User"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createUser: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreUserRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `User` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["User"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getUser: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `User` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["User"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteUser: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateUser: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateUserRequest"];
            };
        };
        responses: {
            /** description: `User`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["User"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listAccessKeys: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `AccessKey` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AccessKey"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createAccessKey: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateAccessKeyRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `NewAccessKey` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    /** description: `no-store`: the answer carries the secret of the new key, which no other answer shows (E34 batch 6 D62). */
                    "Cache-Control"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NewAccessKey"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getAccessKey: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `AccessKey` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AccessKey"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteAccessKey: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getAppProcessPresets: {
        parameters: {
            query?: {
                domain?: string | null;
                cwd?: string | null;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: unknown[];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getAppProcessTask: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            domain: string;
                            name: string;
                            task: string;
                            status: string;
                            exit_code: number | null;
                            started_at: string | null;
                            finished_at: string | null;
                        } | null;
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listAppProcesses: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `AppProcess` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AppProcess"][];
                        meta: components["schemas"]["AppProcessListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createAppProcess: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreAppProcessRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `AppProcess` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AppProcess"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getAppProcess: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `AppProcess` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AppProcess"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteAppProcess: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateAppProcess: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateAppProcessRequest"];
            };
        };
        responses: {
            /** description: `AppProcess`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AppProcess"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getAppProcessEnv: {
        parameters: {
            query?: {
                reveal?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Environment names and set flags; values only with `reveal=1`. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeAppEnvEntry"][];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setAppProcessEnv: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetAppProcessEnvRequest"];
            };
        };
        responses: {
            /** description: The saved environment (names and set flags; values only when the key may reveal them); with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeAppEnvEntry"][];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getAppProcessLogs: {
        parameters: {
            query?: {
                /** description: Number of lines to return (1–1000). Defaults to 200. */
                lines?: number;
                /** description: Opaque cursor from `meta.next` of a previous snapshot; returns lines that appeared since. */
                after?: string;
                /** description: `process` (the output of the process and its reloads) or `task` (the last one-off task). */
                stream?: "process" | "task";
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Log lines and a cursor for the next snapshot. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            lines: unknown[];
                        };
                        meta: components["schemas"]["AppProcessLogMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    reloadAppProcess: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `AppProcess`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AppProcess"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    restartAppProcess: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `AppProcess`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AppProcess"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    startAppProcess: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `AppProcess`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AppProcess"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    stopAppProcess: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `AppProcess`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AppProcess"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    startAppProcessTask: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StartAppProcessTaskRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            id: string;
                            domain: string;
                            name: string;
                            task: string;
                            status: string;
                            exit_code: number | null;
                            started_at: string | null;
                            finished_at: string | null;
                        } | null;
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listUserAuthLogs: {
        parameters: {
            query?: {
                /** description: Entries to return, from 1 to 1000. Defaults to 100. */
                limit?: number;
                /** description: Newer entries to skip, from 0 to 8999. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `AuthLogEntry` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["AuthLogEntry"][];
                        meta: components["schemas"]["LogListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    clearUserAuthLogs: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getBackupExclusions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `BackupExclusions` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["BackupExclusions"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setBackupExclusions: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SetBackupExclusionsRequest"];
            };
        };
        responses: {
            /** description: `BackupExclusions`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["BackupExclusions"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listBackups: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Backup` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Backup"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createBackup: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getBackup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                backup: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Backup` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Backup"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteBackup: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                backup: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    downloadBackup: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                backup: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The archive when it is on this server: an empty body with `X-Accel-Redirect` so nginx serves the bytes (D35). */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    /** description: Usually `application/octet-stream` or `application/x-gzip`. */
                    "Content-Type"?: string;
                    /** description: `attachment; filename="<backup>"` */
                    "Content-Disposition"?: string;
                    /** description: Internal nginx path to the archive file (D35). */
                    "X-Accel-Redirect"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/octet-stream": string;
                };
            };
            /** description: The fetch task when the archive is only on a remote backup host. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    restoreBackup: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                backup: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RestoreBackupRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listCronJobs: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `CronJob` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["CronJob"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createCronJob: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreCronJobRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `CronJob` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["CronJob"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getCronJob: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `CronJob` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["CronJob"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteCronJob: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateCronJob: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateCronJobRequest"];
            };
        };
        responses: {
            /** description: `CronJob`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["CronJob"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    suspendCronJob: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `CronJob`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["CronJob"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendCronJob: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `CronJob`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["CronJob"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getCronReports: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            enabled: boolean;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setCronReports: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetCronReportsRequest"];
            };
        };
        responses: {
            /** description: ; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            enabled: boolean;
                        };
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listDatabases: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Database` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Database"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createDatabase: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreDatabaseRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Database` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Database"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getDatabase: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                database: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Database` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Database"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteDatabase: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                database: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateDatabase: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                database: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateDatabaseRequest"];
            };
        };
        responses: {
            /** description: `Database`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Database"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    dumpDatabase: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                database: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The gzip dump: an empty body with `X-Accel-Redirect` so nginx serves the bytes (D35). */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    /** description: `application/gzip`. */
                    "Content-Type"?: string;
                    /** description: `attachment; filename="<dump>.sql.gz"` */
                    "Content-Disposition"?: string;
                    /** description: Internal nginx path under `/backup/` (D35). */
                    "X-Accel-Redirect"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/gzip": string;
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    changeDatabasePassword: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                database: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChangeDatabasePasswordRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    rebuildDatabase: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                database: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Database`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Database"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    suspendDatabase: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                database: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Database`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Database"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendDatabase: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                database: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Database`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Database"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listDnsZones: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `DnsZone` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsZone"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createDnsZone: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreDnsZoneRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `DnsZone` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsZone"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getDnsZone: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DnsZone` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsZone"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteDnsZone: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateDnsZone: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateDnsZoneRequest"];
            };
        };
        responses: {
            /** description: `DnsZone`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsZone"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getDnsZoneDnssec: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DnsZoneDnssec` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsZoneDnssec"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    rebuildDnsZone: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DnsZone`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsZone"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listDnsRecords: {
        parameters: {
            query?: {
                /** description: Exact record name. */
                name?: string;
                /** description: Exact record type. */
                type?: "A" | "AAAA" | "CAA" | "CNAME" | "DNSKEY" | "DS" | "IPSECKEY" | "KEY" | "MX" | "NS" | "PTR" | "SPF" | "SRV" | "TLSA" | "TXT";
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `DnsRecord` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsRecord"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createDnsRecord: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreDnsRecordRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `DnsRecord` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsRecord"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getDnsRecord: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DnsRecord` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsRecord"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteDnsRecord: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateDnsRecord: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateDnsRecordRequest"];
            };
        };
        responses: {
            /** description: `DnsRecord`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsRecord"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    suspendDnsRecord: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DnsRecord`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsRecord"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendDnsRecord: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DnsRecord`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsRecord"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    suspendDnsZone: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DnsZone`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsZone"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendDnsZone: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DnsZone`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DnsZone"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listDockerApps: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `DockerApp` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerApp"][];
                        meta: components["schemas"]["DockerAppListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createDockerApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreDockerAppRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getDockerApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DockerApp` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerApp"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteDockerApp: {
        parameters: {
            query?: {
                keep_data?: boolean;
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setDockerAppDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetDockerAppDomainRequest"];
            };
        };
        responses: {
            /** description: `DockerApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getDockerAppEnv: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Environment variables with secrets masked (D42). */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerAppEnvEntry"][];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setDockerAppEnv: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetDockerAppEnvRequest"];
            };
        };
        responses: {
            /** description: The saved environment (D42); with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerAppEnvEntry"][];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setDockerAppLimits: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetDockerAppLimitsRequest"];
            };
        };
        responses: {
            /** description: `DockerApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getDockerAppLogs: {
        parameters: {
            query?: {
                /** description: Number of lines to return (1–1000). Defaults to 200. */
                lines?: number;
                /** description: Opaque cursor from `meta.next` of a previous snapshot; returns lines that appeared since. */
                after?: string;
                /** description: Compose service to read (`all` for every service). */
                service?: string;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Log lines and a cursor for the next snapshot (D43). */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            lines: {
                                time: string;
                                service: string;
                                text: string;
                            }[];
                        };
                        meta: components["schemas"]["DockerAppLogMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    restartDockerApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DockerApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    startDockerApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DockerApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    stopDockerApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `DockerApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["DockerApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    startDockerAppTask: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StartDockerAppTaskRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listFiles: {
        parameters: {
            query?: {
                /** description: Folder relative to the home directory; the home directory when left out. */
                path?: string | null;
                /** description: Folders come first, then this order. */
                sort?: "name" | "size" | "mtime";
                order?: "asc" | "desc";
                /** description: List names that start with a dot (default true). */
                hidden?: boolean;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `FileEntry` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    changeFileMode: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChangeFileModeRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    compressFiles: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CompressFilesRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `FileEntry` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    readFile: {
        parameters: {
            query: {
                /** description: File relative to the home directory. */
                path: string;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `FileContent` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileContent"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            413: components["responses"]["TooLarge"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    saveFile: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SaveFileRequest"];
            };
        };
        responses: {
            /** description: `FileContent`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileContent"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            413: components["responses"]["TooLarge"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
            507: components["responses"]["InsufficientStorage"];
        };
    };
    copyFiles: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TransferFilesRequest"];
            };
        };
        responses: {
            /** description: The folder and the names created in it; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** description: the folder, relative to the home directory */
                            destination: string;
                            /** description: the names created in the folder, in the order of `paths`; skipped entries are left out */
                            names: string[];
                        };
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteFiles: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DeleteFilesRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    createDirectory: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateFileRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `FileEntry` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    downloadFiles: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DownloadFilesRequest"];
            };
        };
        responses: {
            /** description: The file, or a zip of a folder or several entries: an empty body with `X-Accel-Redirect` so nginx serves the bytes (D51); with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    /** description: The type of the file; `application/zip` for a zip. */
                    "Content-Type"?: string;
                    /** description: `attachment`, or `inline` for a file shown in the browser, with an ASCII `filename` and the RFC 5987 `filename*`. */
                    "Content-Disposition"?: string;
                    /** description: `default-src 'none'` with `sandbox` for anything but a PDF. */
                    "Content-Security-Policy"?: string;
                    /** description: `nosniff`. */
                    "X-Content-Type-Options"?: string;
                    /** description: Internal nginx path `/_arc_files/<ticket>` of the prepared download (D51). */
                    "X-Accel-Redirect"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/octet-stream": string;
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
            507: components["responses"]["InsufficientStorage"];
        };
    };
    extractArchive: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExtractArchiveRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `FileEntry` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getFileInfo: {
        parameters: {
            query?: {
                /** description: Path relative to the home directory; the home directory when left out. */
                path?: string | null;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `FileEntry` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    moveFiles: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TransferFilesRequest"];
            };
        };
        responses: {
            /** description: The folder and the names created in it; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** description: the folder, relative to the home directory */
                            destination: string;
                            /** description: the names created in the folder, in the order of `paths`; skipped entries are left out */
                            names: string[];
                        };
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    renameFile: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RenameFileRequest"];
            };
        };
        responses: {
            /** description: `FileEntry`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    searchFiles: {
        parameters: {
            query: {
                /** description: Folder to search in, with its subfolders; the home directory when left out. */
                path?: string | null;
                /** description: A name or a shell pattern (`*`, `?`, `[…]`), 1 to 100 characters without `/`; a term without a pattern character matches as `*q*`. */
                q: string;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `FileSearchResult` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileSearchResult"][];
                        meta: components["schemas"]["FileSearchMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getFolderSize: {
        parameters: {
            query?: {
                /** description: Path relative to the home directory; the home directory when left out. */
                path?: string | null;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The bytes of the folder and everything in it. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** description: path relative to the home directory */
                            path: string;
                            /** description: bytes */
                            size: number;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createFile: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateFileRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `FileEntry` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    startUpload: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StartUploadRequest"];
            };
        };
        responses: {
            /** description: The session, new or resumed; with `dry_run`, the planned steps of finishUpload. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** description: the session's token for uploadChunk, finishUpload and cancelUpload */
                            token: string;
                            /** description: bytes of every chunk but the last */
                            chunk_size: number;
                            /** description: number of chunks, indexes 0 to `chunks` − 1 */
                            chunks: number;
                            /** description: indexes of the chunks the session already holds */
                            received: number[];
                        };
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            413: components["responses"]["TooLarge"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
            507: components["responses"]["InsufficientStorage"];
        };
    };
    cancelUpload: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                token: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    finishUpload: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                token: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["FinishUploadRequest"];
            };
        };
        responses: {
            /** description: The existing file when `on_conflict` is `skip` and a file was in the way (nothing was written); with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"];
                    } | components["schemas"]["DryRun"];
                };
            };
            /** description: The uploaded file. */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["FileEntry"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            413: components["responses"]["TooLarge"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
            507: components["responses"]["InsufficientStorage"];
        };
    };
    uploadChunk: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                token: string;
                index: number;
            };
            cookie?: never;
        };
        /** description: The bytes of the chunk: `chunk_size` bytes, the last chunk the rest of the file. */
        requestBody: {
            content: {
                "application/octet-stream": string;
            };
        };
        responses: {
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
            507: components["responses"]["InsufficientStorage"];
        };
    };
    listUserLogs: {
        parameters: {
            query?: {
                /** description: Entries to return, from 1 to 1000. Defaults to 100. */
                limit?: number;
                /** description: Newer entries to skip, from 0 to 8999. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `LogEntry` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["LogEntry"][];
                        meta: components["schemas"]["LogListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    clearUserLogs: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listMailDomains: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `MailDomain` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createMailDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMailDomainRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `MailDomain` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getMailDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `MailDomain` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteMailDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateMailDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateMailDomainRequest"];
            };
        };
        responses: {
            /** description: `MailDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listMailAccounts: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `MailAccount` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailAccount"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createMailAccount: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["StoreMailAccountRequest"] & {
                    /** default: false */
                    discard_all?: boolean;
                };
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `MailAccount` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailAccount"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getMailAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
                account: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `MailAccount` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailAccount"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteMailAccount: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                account: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateMailAccount: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                account: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateMailAccountRequest"];
            };
        };
        responses: {
            /** description: `MailAccount`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailAccount"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    changeMailAccountPassword: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                account: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChangeMailAccountPasswordRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    suspendMailAccount: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                account: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `MailAccount`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailAccount"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendMailAccount: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                account: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `MailAccount`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailAccount"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getMailDomainDnsRecords: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `MailDnsRecord` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDnsRecord"][];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    requestMailDomainLetsEncrypt: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RequestMailLetsEncryptRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `MailDomain` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    rebuildMailDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `MailDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setMailDomainSmtpRelay: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetMailDomainRelayRequest"];
            };
        };
        responses: {
            /** description: `MailDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteMailDomainSmtpRelay: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setMailDomainSsl: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetMailDomainSslRequest"];
            };
        };
        responses: {
            /** description: `MailDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteMailDomainSsl: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    suspendMailDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `MailDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendMailDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `MailDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MailDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listMalwareFindings: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `MalwareFinding` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MalwareFinding"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    ignoreMalwareFinding: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                finding: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    quarantineMalwareFinding: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                finding: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `MalwareQuarantine`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MalwareQuarantine"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listMalwareIgnores: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `MalwareIgnore` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MalwareIgnore"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteMalwareIgnore: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                sha256: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listMalwareQuarantine: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `MalwareQuarantine` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MalwareQuarantine"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteMalwareQuarantine: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    restoreMalwareQuarantine: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listMalwareScans: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `MalwareScan` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["MalwareScan"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    startMalwareScan: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["StartMalwareScanRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getNodeAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `NodeAccount` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeAccount"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setNodeEnabled: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetNodeEnabledRequest"];
            };
        };
        responses: {
            /** description: `NodeAccount`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeAccount"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listNodeApps: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `NodeApp` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"][];
                        meta: components["schemas"]["NodeAppListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createNodeApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreNodeAppRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `NodeApp` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    detectNodeApp: {
        parameters: {
            query?: {
                cwd?: string | null;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            package_json: string;
                            start: string;
                            template: string;
                            scripts: string;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getNodeApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `NodeApp` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteNodeApp: {
        parameters: {
            query?: {
                keep_files?: boolean;
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateNodeApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateNodeAppRequest"];
            };
        };
        responses: {
            /** description: `NodeApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    buildNodeApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["BuildNodeAppRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getNodeAppEnv: {
        parameters: {
            query?: {
                reveal?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Environment names and set flags (D41); values only with `reveal=1`. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeAppEnvEntry"][];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setNodeAppEnv: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetNodeAppEnvRequest"];
            };
        };
        responses: {
            /** description: The saved environment (names and set flags; values only when the key may reveal them); with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeAppEnvEntry"][];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    installNodeApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getNodeAppLogs: {
        parameters: {
            query?: {
                /** description: Number of lines to return (1–1000). Defaults to 200. */
                lines?: number;
                /** description: Opaque cursor from `meta.next` of a previous snapshot; returns lines that appeared since. */
                after?: string;
                /** description: Which log file to read. */
                stream?: "out" | "err" | "install" | "build";
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Log lines and a cursor for the next snapshot (D43). */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            lines: unknown[];
                        };
                        meta: components["schemas"]["NodeAppLogMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    reloadNodeApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `NodeApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    restartNodeApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `NodeApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    startNodeApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `NodeApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    stopNodeApp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `NodeApp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeApp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listNodeReleases: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `NodeRelease` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeRelease"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    listNodeVersions: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `NodeRuntime` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeRuntime"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    installNodeVersion: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InstallNodeVersionRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteNodeVersion: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                version: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setNodeDefaultVersion: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                version: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `NodeAccount`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodeAccount"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listNodePackages: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
                version: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `NodePackage` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["NodePackage"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    installNodePackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                version: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InstallNodePackageRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    checkNodePackages: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                version: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateNodePackages: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                version: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Link: components["headers"]["Link"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteNodePackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                version: string;
                package: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    changeUserPackage: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserPackageRequest"];
            };
        };
        responses: {
            /** description: `User`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["User"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    changeUserPassword: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserPasswordRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listPorts: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The ports of the account with the totals of its pool. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"][];
                        meta: components["schemas"]["PortListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    givePorts: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GivePortsRequest"];
            };
        };
        responses: {
            /** description: The ports of the account with the totals of its pool; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"][];
                        meta: components["schemas"]["PortListMeta"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    requestPorts: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RequestPortsRequest"];
            };
        };
        responses: {
            /** description: The owner that was notified and the count asked for; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            /** description: The reseller or administrator that received the notification. */
                            owner: string;
                            count: number;
                        };
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    reservePort: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReservePortRequest"];
            };
        };
        responses: {
            /** description: `PortEntry`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deletePorts: {
        parameters: {
            query?: {
                force?: boolean;
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                /** description: A port (`30005`) or a range (`30010-30019`). */
                range: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setPortPublic: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
                /** description: Act only when the port is used with this protocol (404 otherwise). */
                proto?: "tcp" | "udp";
            };
            header?: never;
            path: {
                user: string;
                /** description: A port (`30005`) or a range (`30010-30019`). */
                range: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetPortPublicRequest"];
            };
        };
        responses: {
            /** description: `PortEntry`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setPortPublicOk: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                /** description: A port (`30005`) or a range (`30010-30019`). */
                range: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SetPortPublicOkRequest"];
            };
        };
        responses: {
            /** description: The ports of the account with the totals of its pool; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"][];
                        meta: components["schemas"]["PortListMeta"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    reclaimPorts: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                /** description: A port (`30005`) or a range (`30010-30019`). */
                range: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The ports of the account with the totals of its pool; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"][];
                        meta: components["schemas"]["PortListMeta"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    releasePort: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
                /** description: Act only when the port is used with this protocol (404 otherwise). */
                proto?: "tcp" | "udp";
            };
            header?: never;
            path: {
                user: string;
                /** description: A port (`30005`) or a range (`30010-30019`). */
                range: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The ports of the account with the totals of its pool; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["PortEntry"][];
                        meta: components["schemas"]["PortListMeta"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listSecrets: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `UserSecret` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["UserSecret"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createSecret: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateUserSecretRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `UserSecret` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["UserSecret"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getSecret: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                /** description: The secret name, with or without its leading slash: `/shop/db` (encoded as `%2Fshop%2Fdb`) or `shop/db`. */
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `UserSecret` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["UserSecret"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteSecret: {
        parameters: {
            query?: {
                force?: boolean;
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                /** description: The secret name, with or without its leading slash: `/shop/db` (encoded as `%2Fshop%2Fdb`) or `shop/db`. */
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateSecret: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                /** description: The secret name, with or without its leading slash: `/shop/db` (encoded as `%2Fshop%2Fdb`) or `shop/db`. */
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateUserSecretRequest"];
            };
        };
        responses: {
            /** description: `UserSecret`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["UserSecret"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    rollbackSecret: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                /** description: The secret name, with or without its leading slash: `/shop/db` (encoded as `%2Fshop%2Fdb`) or `shop/db`. */
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RollbackUserSecretRequest"];
            };
        };
        responses: {
            /** description: ; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            secret: unknown[];
                            /** description: the apps that reference the secret */
                            apps: {
                                type: string;
                                id: string;
                            }[];
                            /** description: whether the running ones were restarted */
                            restarted: boolean;
                            /** description: running apps that did not restart; the value is changed anyway */
                            failed: {
                                type: string;
                                id: string;
                            }[];
                        };
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    putSecretValue: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                /** description: The secret name, with or without its leading slash: `/shop/db` (encoded as `%2Fshop%2Fdb`) or `shop/db`. */
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PutUserSecretValueRequest"];
            };
        };
        responses: {
            /** description: ; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            secret: unknown[];
                            /** description: the apps that reference the secret */
                            apps: {
                                type: string;
                                id: string;
                            }[];
                            /** description: whether the running ones were restarted */
                            restarted: boolean;
                            /** description: running apps that did not restart; the value is changed anyway */
                            failed: {
                                type: string;
                                id: string;
                            }[];
                        };
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listSnapshots: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Snapshot` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Snapshot"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createSnapshot: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getSnapshot: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                snapshot: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `Snapshot` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Snapshot"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteSnapshot: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                snapshot: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listSnapshotFiles: {
        parameters: {
            query?: {
                path?: string;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
                snapshot: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `SnapshotFileEntry` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["SnapshotFileEntry"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    restoreSnapshot: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                snapshot: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RestoreSnapshotRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `Task` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listSshKeys: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `SshKey` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["SshKey"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    addSshKey: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AddSshKeyRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `SshKey` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["SshKey"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteSshKey: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listUserStats: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `StatsMonth` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["StatsMonth"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    suspendUser: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `User`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["User"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listUserTasks: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `Task` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Task"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    disableUserTwoFactor: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendUser: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `User`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["User"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listWebDomains: {
        parameters: {
            query?: {
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `WebDomain` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"][];
                        meta: components["schemas"]["ListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    createWebDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreWebDomainRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `WebDomain` */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getWebDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `WebDomain` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    deleteWebDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    updateWebDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["UpdateWebDomainRequest"];
            };
        };
        responses: {
            /** description: `WebDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    addWebDomainAlias: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WebDomainAliasRequest"];
            };
        };
        responses: {
            /** description: `WebDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteWebDomainAlias: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
                alias: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    requestWebDomainLetsEncrypt: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["LetsEncryptRequest"];
            };
        };
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: `WebDomain` */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    Location: components["headers"]["Location"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    getWebDomainLogs: {
        parameters: {
            query?: {
                /** description: Which log to read. */
                type?: "error" | "access";
                /** description: Number of lines to return (1–1000). Defaults to 200. */
                lines?: number;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: The last lines of the log, the newest last (E37 spec §4.1). */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            lines: string[];
                        };
                        meta: components["schemas"]["WebDomainLogMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    getWebDomainPhp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `WebDomainPhp` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomainPhp"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
    setWebDomainPhp: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SetWebDomainPhpRequest"];
            };
        };
        responses: {
            /** description: `WebDomainPhp`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomainPhp"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    purgeWebDomainCache: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `WebDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    rebuildWebDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `WebDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    setWebDomainSsl: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["WebDomainSslRequest"];
            };
        };
        responses: {
            /** description: `WebDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteWebDomainSsl: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: With `dry_run`: the planned steps; nothing ran. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DryRun"];
                };
            };
            /** description: No content. */
            204: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content?: never;
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    suspendWebDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `WebDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    unsuspendWebDomain: {
        parameters: {
            query?: {
                /** description: Validate, authorize and plan the change, and answer with its steps instead of running them. */
                dry_run?: boolean;
            };
            header?: never;
            path: {
                user: string;
                domain: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: `WebDomain`; with `dry_run`, the planned steps. */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"];
                    } | components["schemas"]["DryRun"];
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
            503: components["responses"]["Unavailable"];
        };
    };
    listAllWebDomains: {
        parameters: {
            query?: {
                /** description: One user in the scope of the key; the list then holds only that user. A user outside the scope answers 404. */
                user?: string;
                /** description: ISO 8601 time, UTC without an offset: only the users whose objects of this kind changed at or after it, each with all its objects. Use the `meta.as_of` of the previous first page. */
                updated_since?: string;
                /** description: Page size, from 1 to 1000. Without it the list is complete. */
                limit?: number;
                /** description: Items to skip. Used when `limit` is set; 0 when omitted. */
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** description: Array of `WebDomain` */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["RequestId"];
                    "ArcPanel-Version": components["headers"]["Version"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["WebDomain"][];
                        meta: components["schemas"]["CrossUserListMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthenticated"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationFailed"];
            429: components["responses"]["TooManyRequests"];
            500: components["responses"]["ServerError"];
        };
    };
}
