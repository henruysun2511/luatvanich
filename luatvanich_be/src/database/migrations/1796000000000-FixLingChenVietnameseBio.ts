import { MigrationInterface, QueryRunner } from 'typeorm';

const previousBio =
  '广西万益（河内）律师事务所创始人、主任｜广西万益（崇左）律师事务所执行主任。法学学士，2010年留学河内大学，中越双语双证实战涉外律师。\n\n社会职务：崇左市第四、五、六届政协委员、崇左市人大立法专家顾问、广西律协东盟法律专业委员会委员。所获荣誉：全区普法先进个人、崇左市优秀律师、广西律师行业优秀共产党员。\n\n拥有十余年中越跨境法律实务经验，擅长企业赴越投资并购、跨境项目谈判、法律尽职调查、跨境民商事及跨境刑事业务；专业覆盖国际贸易、人工智能、基建工程、矿业、地产、现代农业领域，熟练运用RCEP及越南本土法律实务。同时承接越南机构及企业在华法律业务，为双向跨境项目提供务实落地的法律保障。';
const vietnameseBio =
  'Với hơn 10 năm kinh nghiệm pháp lý xuyên biên giới Việt–Trung, ông trực tiếp tư vấn đầu tư, M&A, đàm phán dự án, thẩm định pháp lý và xử lý các vụ việc dân sự, thương mại, hình sự có yếu tố nước ngoài. Ông am hiểu RCEP và thực tiễn pháp luật bản địa trong các lĩnh vực thương mại quốc tế, AI, hạ tầng, khai khoáng, bất động sản và nông nghiệp hiện đại, đồng thời hỗ trợ các tổ chức và doanh nghiệp Việt Nam xử lý công việc pháp lý tại Trung Quốc.\n\nÔng tốt nghiệp Đại học Quảng Tây và từng học tập tại Trường Đại học Hà Nội năm 2010. Ông thông thạo tiếng Việt và tiếng Trung, có chứng chỉ hành nghề luật sư tại Trung Quốc và giấy phép hành nghề tại Việt Nam.';

const updateBio = `
  UPDATE lawyer_translations
  SET bio = $1, updated_at = NOW()
  WHERE slug = 'ling-chen' AND language_code = 'vi' AND bio = $2
`;

export class FixLingChenVietnameseBio1796000000000
  implements MigrationInterface
{
  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(updateBio, [vietnameseBio, previousBio]);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(updateBio, [previousBio, vietnameseBio]);
  }
}
