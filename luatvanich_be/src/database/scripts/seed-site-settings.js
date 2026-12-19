const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const { Pool } = require('pg');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

function loadTsModule(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  content = content.replace(/import\s+type\s+[^;]+;/g, '');
  content = content.replace(/import\s+.*?from\s+['"]@\/[^'"]+['"];?/g, '');
  
  const js = ts.transpileModule(content, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
  }).outputText;
  
  const m = { exports: {} };
  const fn = new Function('module', 'exports', 'require', js);
  fn(m, m.exports, (modPath) => {
    if (modPath.startsWith('.')) {
      const resolved = path.resolve(path.dirname(filePath), modPath);
      const possible = [resolved + '.ts', resolved + '.tsx', resolved + '/index.ts'];
      for (const p of possible) {
        if (fs.existsSync(p)) return loadTsModule(p);
      }
    }
    return require(modPath);
  });
  return m.exports;
}

// const DATABASE_URL = 'postgresql://neondb_owner:npg_eqcBEYvh8N3J@ep-curly-rain-b3n293tb-pooler.c-4.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

async function main() {
  const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME || 'luatvanich',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'postgres',
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
  });

  console.log('Connecting to configured PostgreSQL database...');
  const client = await pool.connect();

  try {
    console.log('Dropping old site_settings if exists and creating new schema...');
    await client.query(`DROP TABLE IF EXISTS site_settings CASCADE;`);
    await client.query(`
      CREATE TABLE site_settings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        setting_key VARCHAR(100) UNIQUE NOT NULL,
        setting_group VARCHAR(50) NOT NULL,
        value JSONB NOT NULL,
        description VARCHAR(255),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW(),
        deleted_at TIMESTAMPTZ
      );
      CREATE INDEX idx_site_settings_group ON site_settings(setting_group);
    `);
    console.log('Table site_settings created/verified.');

    // Load constants
    const feConstantsDir = path.resolve(__dirname, '../../../../luatvanich_fe/src/constants');
    const siteMod = loadTsModule(path.join(feConstantsDir, 'site.constants.ts'));
    const layoutMod = loadTsModule(path.join(feConstantsDir, 'layout.constants.ts'));
    const homeMod = loadTsModule(path.join(feConstantsDir, 'home.constants.ts'));
    const aboutMod = loadTsModule(path.join(feConstantsDir, 'about.constants.ts'));

    const records = [
      // Site
      {
        setting_key: 'site_info',
        setting_group: 'site',
        value: siteMod.SITE_INFO,
        description: 'Thông tin thương hiệu, pháp lý, hotline, người đại diện và hình ảnh'
      },
      // Layout (Footer & Floating Contact — Header fixed in frontend)
      {
        setting_key: 'layout_footer',
        setting_group: 'layout',
        value: layoutMod.FOOTER_LINKS,
        description: 'Liên kết chân trang'
      },
      {
        setting_key: 'layout_floating_contact',
        setting_group: 'layout',
        value: layoutMod.FLOATING_CONTACT_CONFIG,
        description: 'Nút liên hệ nổi (Zalo, Hotline, WeChat)'
      },
      // Home
      {
        setting_key: 'home_hero',
        setting_group: 'home',
        value: homeMod.HERO_CONTENT,
        description: 'Trang chủ: Hero Banner & Tagline'
      },
      {
        setting_key: 'home_ticker',
        setting_group: 'home',
        value: homeMod.TICKER_WORDS,
        description: 'Trang chủ: Dải chữ chạy (Ticker)'
      },
      {
        setting_key: 'home_stats',
        setting_group: 'home',
        value: homeMod.HOME_STATS,
        description: 'Trang chủ: Các con số ấn tượng'
      },
      {
        setting_key: 'home_intro',
        setting_group: 'home',
        value: homeMod.INTRO_SECTION,
        description: 'Trang chủ: Khối giới thiệu tổng quan'
      },
      {
        setting_key: 'home_honors',
        setting_group: 'home',
        value: homeMod.HONORS_SECTION,
        description: 'Trang chủ: Danh hiệu & Uy tín'
      },
      {
        setting_key: 'home_licenses',
        setting_group: 'home',
        value: homeMod.LICENSES_SECTION,
        description: 'Trang chủ: Giấy phép & hồ sơ pháp lý'
      },
      {
        setting_key: 'home_team',
        setting_group: 'home',
        value: homeMod.TEAM_SECTION,
        description: 'Trang chủ: Khối đội ngũ luật sư tiêu biểu'
      },
      {
        setting_key: 'home_advantages',
        setting_group: 'home',
        value: homeMod.ADVANTAGES_SECTION,
        description: 'Trang chủ: Thế mạnh vượt trội'
      },
      {
        setting_key: 'home_services',
        setting_group: 'home',
        value: homeMod.SERVICES_SECTION,
        description: 'Trang chủ: Khối danh mục dịch vụ pháp lý'
      },
      {
        setting_key: 'home_network',
        setting_group: 'home',
        value: homeMod.NETWORK_SECTION,
        description: 'Trang chủ: Bản đồ mạng lưới Việt - Trung'
      },
      {
        setting_key: 'home_why_choose',
        setting_group: 'home',
        value: homeMod.WHY_CHOOSE_SECTION,
        description: 'Trang chủ: Tại sao chọn Luật Vạn Ích'
      },
      {
        setting_key: 'home_contact',
        setting_group: 'home',
        value: homeMod.CONTACT_SECTION_DATA,
        description: 'Trang chủ: Khối đặt lịch & liên hệ tư vấn'
      },
      // About
      {
        setting_key: 'about_hero',
        setting_group: 'about',
        value: aboutMod.ABOUT_HERO,
        description: 'Trang giới thiệu: Hero Banner'
      },
      {
        setting_key: 'about_name_meaning',
        setting_group: 'about',
        value: aboutMod.ABOUT_NAME_MEANING,
        description: 'Trang giới thiệu: Ý nghĩa tên gọi Vạn Ích'
      },
      {
        setting_key: 'about_mission',
        setting_group: 'about',
        value: aboutMod.ABOUT_MISSION,
        description: 'Trang giới thiệu: Sứ mệnh, tầm nhìn, giá trị cốt lõi'
      },
      {
        setting_key: 'about_timeline',
        setting_group: 'about',
        value: aboutMod.ABOUT_TIMELINE,
        description: 'Trang giới thiệu: Dòng lịch sử phát triển'
      },
      {
        setting_key: 'about_org',
        setting_group: 'about',
        value: aboutMod.ABOUT_ORG,
        description: 'Trang giới thiệu: Cơ cấu tổ chức & Ban lãnh đạo'
      },
      {
        setting_key: 'about_workflow',
        setting_group: 'about',
        value: aboutMod.ABOUT_WORKFLOW,
        description: 'Trang giới thiệu: Quy trình dịch vụ 4 bước'
      },
      {
        setting_key: 'about_principles',
        setting_group: 'about',
        value: aboutMod.ABOUT_PRINCIPLES,
        description: 'Trang giới thiệu: 4 cam kết vàng'
      },
      {
        setting_key: 'about_gallery',
        setting_group: 'about',
        value: aboutMod.ABOUT_GALLERY,
        description: 'Trang giới thiệu: Bộ sưu tập hình ảnh hoạt động'
      },
      {
        setting_key: 'about_faqs',
        setting_group: 'about',
        value: aboutMod.ABOUT_FAQS,
        description: 'Trang giới thiệu: Câu hỏi thường gặp'
      },
      {
        setting_key: 'about_cta',
        setting_group: 'about',
        value: aboutMod.ABOUT_CTA_BAND,
        description: 'Trang giới thiệu: Dải kêu gọi hành động'
      },
    ];

    console.log(`Seeding ${records.length} site settings...`);

    for (const item of records) {
      await client.query(`
        INSERT INTO site_settings (setting_key, setting_group, value, description, updated_at)
        VALUES ($1, $2, $3, $4, NOW())
        ON CONFLICT (setting_key) 
        DO UPDATE SET 
          value = EXCLUDED.value,
          description = EXCLUDED.description,
          updated_at = NOW();
      `, [item.setting_key, item.setting_group, JSON.stringify(item.value), item.description]);
      console.log(`- Seeded: [${item.setting_group}] ${item.setting_key}`);
    }

    console.log('SUCCESS: All site settings seeded successfully!');
  } catch (err) {
    console.error('ERROR during seeding:', err);
    throw err;
  } finally {
    client.release();
    await pool.end();
  }
}

main();
