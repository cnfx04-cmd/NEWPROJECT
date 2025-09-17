// migrations.js - cria tabelas e admin padrão
import sqlite3 from 'sqlite3';
const db = new sqlite3.Database('./db.sqlite');
db.serialize(()=>{
  db.run(`CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,email TEXT UNIQUE,password TEXT,role TEXT)`);
  db.run(`CREATE TABLE IF NOT EXISTS consultations (id INTEGER PRIMARY KEY AUTOINCREMENT,user_id INTEGER,date TEXT,type TEXT,notes TEXT,created_at TEXT DEFAULT (datetime('now')),FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)`);
  db.get('SELECT * FROM users WHERE email=?',['admin@admin.com'],(err,row)=>{
    if(!row){
      import('bcrypt').then(b=>b.default.hash('admin123',10).then(hash=>{
        db.run('INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)',['Admin','admin@admin.com',hash,'admin']);
        console.log('Admin criado: admin@admin.com / admin123');
      }));
    }
  });
  console.log('Migrações concluídas.');
  db.close();
});