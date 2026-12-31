# Connect the database you already have

Repository only, not shown on the website.

## Storyboard

| Picture | Spoken | Headline | Small text |
| --- | --- | --- | --- |
| Supplier list in the old ERP | All your suppliers are in the old ERP. Do you have to move them? | All your suppliers are in the old ERP. **Do you have to move them?** | Build a purchasing app from scratch · Lesson 8 |
| Setup, Datasources, New datasource: PostgreSQL, then the address | No. Add a datasource, choose the type of database, and fill in its address. | Add a **datasource** | PostgreSQL, MySQL, Oracle, SQL Server and more |
| Test connection: Connection ok | Test the connection. It works. | Test the connection. **It works.** | You know right away if the address is right |
| Sync objects: tick erp_supplier, create the object | Pick the table you need, and it becomes an object. The data stays where it is. | Pick a table. **It becomes an object.** | The data stays where it is |
| Old ERP Suppliers in the app, filtered by city | The suppliers from the old ERP now show up in the app. You can look them up, and filter them. | In the app, **ready to look up** | Fields renamed, and added to the menu |
| The read-only record, then the rule shown when connecting | Here, you can only read them. Nothing changes in the old database. | Read only here. **The old data stays as it is.** | It says so when you connect: never creates or changes tables |
| Supplier list, next lesson | Next lesson: built with clicks, ready for developers. | Next lesson: **Built with clicks, ready for developers** | Build a purchasing app from scratch · Lesson 9 |
| Closing card | ObjectOS. You set the rules. The system follows them. | You set the rules. **The system follows them.** |  |

## Notes

- Recorded on 2026-12-31 on 19.1.0-next.20261230.1; walked through again that day on the released 19.1.0, the screens are the same. Needs 19.1 or later: on 19.0.0, Create datasource first shows an error (objectstack#43582, fixed).
- The purchasing app already has an object named supplier, so the table in the old database is called erp_supplier.

## YouTube

- Title: Search your old ERP data without moving it | Connect an existing database, purchasing app lesson 8
- Alternative: Connect the database you already have | Connect an existing database, purchasing app lesson 8
- Words on the cover: Old ERP data. No migration.
