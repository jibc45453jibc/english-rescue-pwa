const m = (unit, number, prompt, translation, answer, keywords, evidence, synonyms) => ({
  id: `u${unit}-match-${number}`, unit, number, type: 'matching', prompt, translation,
  answer, keywords: keywords.split('|'), evidence, synonyms: synonyms.split('|'),
})

export const passages = {
  1: {
    title: 'Understanding Chinese Culture and Tradition',
    titleZh: '理解中国文化与传统',
    summary: '文章从建筑、艺术、服饰、饮食、语言、宗教和社会价值观等方面介绍中国文化。它强调中国传统延续至今，并在与现代和西方文化接触的过程中继续影响中国人的生活。',
    oneLine: '中国传统文化通过建筑、艺术、服饰、饮食、语言、宗教和家庭价值延续至今。',
    outlines: { A:'传统与西方影响共同塑造现代中国文化', B:'中国现代城市建筑享誉世界', C:'中国建筑传统及其对亚洲的影响', D:'中国艺术、雕塑和陶器的连续性', E:'服饰体现社会地位，丝绸也是贸易商品', F:'中国饮食影响亚洲其他菜系并发生本地化', G:'汉语历史、人口规模与海外教学', H:'古代崇拜由上帝转向天', I:'民间传说、宗教和现代节日', J:'中国文化重视社会、尊重与家庭价值' },
  },
  2: {
    title: 'Green Growth', titleZh: '绿色增长',
    summary: '文章讨论新兴市场企业如何把资源短缺和环境问题转化为商业机会。企业通过节约资源、设定绿色目标、激励员工、与政府和非政府组织合作以及教育消费者，实现利润与环保并行，同时文章也提醒成功与绿色之间未必存在简单因果关系。',
    oneLine: '新兴市场企业可以通过创新和合作，把环境限制转化为盈利的绿色商业策略。',
    outlines: { A:'人口与经济增长给环境带来压力', B:'政策制定者常采用西方中心的方法', C:'研究确认16家可持续发展领先企业', D:'企业把资源限制变成机会', E:'企业设定绿色目标和用水标准', F:'企业激励员工提出环保创意', G:'企业与政府、NGO和供应商合作', H:'企业教育低收入消费者并开发健康环保产品', I:'质疑绿色与成功之间的因果关系', J:'环保并非富国专属，也可成为盈利策略' },
  },
  3: {
    title: 'What Will Smart Homes Look Like 10 Years from Now?', titleZh: '十年后的智能家居会是什么样子？',
    summary: '文章描绘未来智能住宅如何利用人工智能、机器人和传感器学习住户习惯、完成家务、监测健康并提前发现住宅问题。同时，智能设备收集的大量个人数据也会带来隐私泄露和黑客攻击风险。最终，智能家居可能像电力和空调一样不可或缺。',
    oneLine: '未来智能家居会主动照顾住户，但也会带来隐私与网络安全风险。',
    outlines: { A:'未来智能住宅的一天', B:'美国智能住宅数量快速增加', C:'AI学习需求，机器人和传感器提供帮助', D:'联网设备可能成为黑客目标', E:'AI追踪住户习惯并个性化服务', F:'扫地机器人、机器狗和智能家具', G:'智能机械臂帮助做饭、清洁和残障人士', H:'监测饮食、用药、疾病、漏水和害虫', I:'隐私风险和物联网攻击案例', J:'智能家居将成为基础设施' },
  },
  4: {
    title: 'The Father of Hybrid Rice: Freeing Humanity from Hunger', titleZh: '杂交水稻之父：让人类摆脱饥饿',
    summary: '文章回顾袁隆平从青年时期立志解决饥饿问题，到发现雄性不育野生稻、培育三系和两系杂交水稻，再到研究超级杂交稻和海水稻的历程。他在长期失败和质疑中坚持研究，大幅提高水稻产量，并将杂交水稻技术推广到世界多国。',
    oneLine: '袁隆平用一生研究杂交水稻，提高粮食产量，为中国和世界粮食安全作出贡献。',
    outlines: { A:'中国重视农业与粮食问题', B:'袁隆平的求学、梦想和总体贡献', C:'饥荒促使研究，提出雄性不育思路', D:'多年失败后发现雄性不育野生稻', E:'培育首个三系杂交稻并推广全国', F:'成立研究中心，困难时期仍获资金支持', G:'两系杂交稻产量和质量进一步提高', H:'人口增长引发粮食担忧，启动超级稻研究', I:'海水稻研究和国际实验', J:'技术推广全球，可额外养活五亿人' },
  },
}

export const matchingQuestions = [
  m(1,11,"An individual's social status can be identified according to his or her dress.",'可以根据一个人的服装判断其社会地位。','E','social status|dress','E段指出帝国时代的服饰依据个人社会地位而有明显区别。','dress ↔ fashion/clothing|according to ↔ based on|identified ↔ distinguished'),
  m(1,12,'People shifted their worship from the original diviners to heaven.','人们的崇拜对象后来转向了“天”。','H','shifted worship|diviners|heaven','H段写商夏时期国王和占卜者担任祭司，周朝时崇拜方向转向更广泛的“天”。','shifted their worship ↔ orientation of worship shifted|heaven ↔ ideology of heaven'),
  m(1,13,'The architecture in urban centers of provincial cities has established a world-class reputation.','中国城市中心的建筑已经享有世界级声誉。','B','architecture|urban centers|world-class','B段写中国建筑技艺享誉世界，香港、北京等行政城市中心拥有杰出建筑。','world-class reputation ↔ renowned the world over|urban centers ↔ administrative urban centers'),
  m(1,14,'Cuisines in some Asian countries have been influenced by Chinese food, but with their localization.','一些亚洲国家的菜系受到中国饮食影响，同时进行了本地化调整。','F','cuisines|Asian countries|localization','F段写中国饮食显著影响亚洲其他菜系，并根据不同地区进行调整。','localization ↔ adaptations/localities|some Asian countries ↔ across Asia'),
  m(1,15,'Many holidays in China come from some customs, unexplained stories and religion.','许多中国节日起源于习俗、无法解释的故事和宗教。','I','holidays|stories|religion','I段写神话、未知现象和宗教界限模糊，民间传说后来演变为现代中国节日。','unexplained stories ↔ myths/unexplained phenomena/folklore|come from ↔ evolved into'),
  m(1,16,'Foreign students can learn Chinese in their own countries nowadays.','如今外国学生可以在自己的国家学习汉语。','G','foreign students|learn Chinese|own countries','G段写普通话不仅在中国使用，也在一些非洲国家和西方国家的学校教授。','learn Chinese ↔ Mandarin is being taught|foreign countries ↔ African countries and the West'),
  m(1,17,'Chinese traditions have a large impact on the culture of the Chinese people today.','中国传统对当代中国人的文化产生了重大影响。','A','traditions|impact|today','A段写当代中国文化深受世代传承的传统以及西方影响。','large impact ↔ heavily influenced|today ↔ present day'),
  m(1,18,'Silk acted as a commodity for trade between China and other countries.','丝绸曾是中国与其他国家之间的重要贸易商品。','E','silk|trade|commodity','E段明确写丝绸不仅是服装材料，也是中国至关重要的贸易商品。','acted as ↔ was|commodity for trade ↔ crucial trade commodity'),
  m(1,19,'Art pieces in the early age contain sculptures and pottery, which shows a continuity of the Chinese tradition.','早期艺术品包括雕塑和陶器，体现了中国传统的连续性。','D','sculptures|pottery|continuity','D段写早期石器时代艺术主要由简单雕塑和陶器组成，中国艺术在传统内部具有明显连续性。','contain ↔ consist of|shows continuity ↔ distinctive level of continuity'),
  m(1,20,'Unlike Western cultures, Chinese culture puts more focus on mutual respect and strong family values.','不同于西方文化，中国文化更重视相互尊重和牢固的家庭价值观。','J','respect|family values|Western','J段把中国文化的社会性与西方个人主义对比，并列出尊重和牢固家庭价值观。','puts more focus on ↔ strong focus/held in high regard|unlike ↔ as opposed to'),

  m(2,11,'Workers in the sustainability champions are motivated to provide green ideas.','可持续发展领先企业的员工受到激励，积极提出环保创意。','F','workers|motivated|green ideas','F段写企业鼓励员工提出绿色创意，并给降低环境影响的员工发奖金。','are motivated ↔ encourage/give bonuses|provide ↔ come up with|workers ↔ staff'),
  m(2,12,'It is suggested that companies learn from their peers with similar backgrounds.','文章建议企业向具有相似背景的同类企业学习。','C','companies|peers|similar backgrounds','C段写本土产生的创意比西方方案更容易被同类企业复制。','learn from ↔ copy ideas|similar companies ↔ peers|similar backgrounds ↔ home-grown'),
  m(2,13,'Local woodworkers are organized to connect with poor furniture buyers.','当地木工被组织起来，与低收入家具购买者建立联系。','H','woodworkers|organized|poor furniture buyers','H段写Masisa把当地木工组织成网络，并将他们与低收入家具买家联系。','woodworkers ↔ carpenters|poor ↔ low-income|organized ↔ organizes into networks'),
  m(2,14,'Those who criticize environmentalism insist that greenery is only possible in rich countries.','环保主义的批评者坚持认为，只有富裕国家才有条件推行绿色发展。','J','criticize environmentalism|greenery|rich countries','J段写许多环保主义批评者认为环保是富裕世界的奢侈品。','those who criticize ↔ critics|only possible in rich countries ↔ rich-world luxury'),
  m(2,15,'In order to deal with the problem of the supply chain, the sustainability champions look for cooperation with governments and NGOs.','为解决供应链问题，可持续发展领先企业寻求与政府和非政府组织合作。','G','supply chain|governments|NGOs','G段提到不可靠的供应链，并写企业与政府和NGO建立伙伴关系。','problem ↔ unreliable|cooperation ↔ partnerships|look for ↔ form'),
  m(2,16,'Some successful companies are able to spend a large amount of money on greenery.','一些成功的公司有能力在环保方面投入大量资金。','I','successful companies|spend money|greenery','I段写一些已经成功的企业发现自己有能力在环保方面大手笔花钱。','successful ↔ having prospered|able to spend ↔ can afford to splurge'),
  m(2,17,'Many officials take examples from Western countries to deal with the problem between the environment and the increasing population.','许多政策制定者借鉴西方模式处理环境与人口增长问题。','B','officials|Western|planetary problems','B段写许多政策制定者采用自上而下、以西方为中心的方法处理全球问题。','officials ↔ policymakers|take examples ↔ adopt an approach|Western countries ↔ Western-centric'),
  m(2,18,'A Chinese air conditioner manufacturer has developed a small-scale device for measuring air pollution that can fit into mobile phones.','一家中国空调制造商研发了可装入手机的空气污染检测小设备。','H','small device|air pollution|mobile phones','H段明确写Broad Group研发了一种可装入手机的微型空气污染测量设备。','small-scale ↔ miniature|manufacturer ↔ Group|fit into ↔ can fit into'),
  m(2,19,'A company that has been bothered by water shortages for many years developed the world’s most water-efficient method for producing cement.','一家长期缺水的公司研发了世界上最节水的水泥生产方法。','D','water shortages|water-efficient|cement','D段写Shree Cement长期受缺水困扰，研发了世界上最节水的水泥制造方法。','bothered by ↔ suffered from|producing ↔ making|for many years ↔ long'),
  m(2,20,'A food and drink company has accepted strict rules of how much water it can consume in producing drinks.','一家食品饮料公司采用严格规则限制饮料生产用水量。','E','food and drink company|strict rules|water','E段写Florida Ice & Farm采用严格标准控制生产饮料时可以消耗的水量。','accepted ↔ adopted|strict rules ↔ strict standards|how much ↔ amount'),

  m(3,11,'Users with restricted ability to move could rely on a product designed to act as an artificial arm.','行动能力受限者可依靠一种充当机械手臂的产品。','G','restricted ability|artificial arm','G段写Nvidia研发智能机械臂，对残障使用者特别有用。','restricted ability ↔ disabled users|artificial arm ↔ robotic arm|rely on ↔ useful for'),
  m(3,12,'Home kits have already stood by preparing everything for you before you go back home from work.','在你下班回家前，家里的智能设备已经准备好一切。','A','home devices|prepared|returning home','A段描绘智能闹钟、淋浴器、电动汽车和药品配送自动为主人准备的场景。','preparing everything ↔ automatically adjusts/turns on/is ready|go back home ↔ get home'),
  m(3,13,'Some insecure devices have already been targeted by cybercriminals to give them chances to break down the Internet.','一些不安全设备遭网络犯罪分子攻击，并被用于破坏互联网。','I','insecure devices|cybercriminals|Internet','I段写黑客接管数十万台不安全物联网设备，用虚假流量攻击网站并使网络连接瘫痪。','cybercriminals ↔ hackers|targeted ↔ took over|break down ↔ crash/cripple'),
  m(3,14,'Every device with the access to Internet can become the target for hackers.','每台联网设备都可能成为黑客目标。','D','every device|Internet|hackers','D段原句指出每台连接互联网的设备都是黑客的潜在目标。','with access ↔ connected|can become ↔ is a potential'),
  m(3,15,'While we are doing chores in the house, smart devices may act as a pet that follows us closely.','做家务时，智能设备可能像宠物一样陪伴我们。','F','chores|smart devices|pet','F段写扫地机器人收拾家务，机器狗Aibo可像宠物一样陪伴人。','doing chores ↔ picking up after us|act as a pet ↔ robotic dog/keep company'),
  m(3,16,'If people take too many sugary drinks, smart accessories in refrigerators will give a warning.','如果人们喝太多含糖饮料，冰箱智能设备会提醒。','H','refrigerators|sugary drinks|warning','H段写冰箱内摄像头和传感器发现人们频繁拿含糖汽水时，会建议更有营养的替代品。','smart accessories ↔ cameras and sensors|too many ↔ too frequently|warning ↔ suggest alternatives'),
  m(3,17,'According to experts, the smart technologies for home will be indispensable for people.','据专家说，智能家居技术将不可或缺。','J','experts|smart-home technology|indispensable','J段写专家认为人们最终会把智能家居视为像电力、冰箱和空调一样必需。','indispensable ↔ essential|According to experts ↔ experts say'),
  m(3,18,'A company suggests that a large amount of homes in the US will be equipped with smart technologies.','一家公司预测美国大量住宅将配备智能技术。','B','company|American homes|smart','B段写研究公司Berg Insight预测6300万美国住宅将达到智能住宅标准。','a company suggests ↔ research firm says|large amount ↔ 63 million|equipped ↔ qualify as smart'),
  m(3,19,'If there are pests swarming into your house, the house will warn the owners to prevent it from getting worse.','如果害虫侵入住宅，房屋会提前警告主人。','H','pests|warn owners|before worse','H段写住宅传感器检查害虫侵扰，在问题管理成本大增前提醒房主。','pests swarming ↔ pest infestation|warn ↔ alert|getting worse ↔ become costlier'),
  m(3,20,'A company is dedicated to tracking the habits of people to cater to their specific needs.','一家公司致力于追踪生活习惯以满足个性化需求。','E','company|tracks habits|specific needs','E段写Crestron开发追踪个人习惯的软件，学习偏好后自动播放音乐或调灯。','dedicated to ↔ working on|specific needs ↔ preferences|tracking ↔ tracks'),

  m(4,11,'Even though it was considered that rice had no hybrid advantages, Yuan Longping has never given up his researches.','尽管当时人们认为水稻没有杂种优势，袁隆平从未放弃研究。','C','no hybrid advantages|never given up','C段写国内外普遍认为自花授粉水稻没有杂种优势，但袁隆平不同意，也没有因困难退缩。','Even though ↔ However|never given up ↔ did not shrink back'),
  m(4,12,'It was believed that the growth of the Chinese population had a great impact on the world food supply.','有人认为中国人口增长会对世界粮食供应产生重大影响。','H','population growth|world food supply','H段写美国经济学家认为中国人口增长会增加粮食需求，进口增长将造成全球粮食短缺。','great impact ↔ greater demand/global shortage|growth of population ↔ growth of Chinese population'),
  m(4,13,'It was claimed that Yuan Longping was leading people into a world with no hunger.','有人称袁隆平正在带领人们走向没有饥饿的世界。','J','leading people|world with no hunger','J段引用美国农学家称袁隆平正在引领人类进入粮食充足的世界。','leading ↔ ushering|no hunger ↔ ample food'),
  m(4,14,'New discoveries were not made until Yuan Longping had suffered from countless failures.','袁隆平经历无数失败后才取得新发现。','D','new discoveries|countless failures','D段写通过大量不成功的实验，袁隆平取得新发现并提出野生稻与栽培稻杂交。','countless failures ↔ numerous unsuccessful tests|not until ↔ through'),
  m(4,15,'Yuan Longping has been dreaming of ensuring that people in China have enough to eat.','袁隆平一直梦想让中国人都有足够食物。','B','dream|enough to eat','B段写“让中国人不再挨饿”一直是袁隆平的梦想。','have enough to eat ↔ let no Chinese go hungry|has been dreaming ↔ has been the dream'),
  m(4,16,'China invested a comparatively large amount of money on hybrid rice amid economically difficult times.','中国在经济困难时期仍为杂交水稻投入了相对大量资金。','F','large amount of money|financially limited','F段写当时中国财政资源有限，但政府仍为研究中心拨款500万元。','economically difficult ↔ financial resources limited|invested ↔ allocated RMB 5 million'),
  m(4,17,'Another half a billion people could be fed on the condition that hybrid rice were cultivated in half the paddy fields of the world.','如果世界一半稻田种植杂交稻，可额外养活五亿人。','J','half paddy fields|500 million people','J段明确计算：若世界一半稻田种杂交稻，增加产量可养活额外五亿人。','another half a billion ↔ additional 500 million|on condition that ↔ if'),
  m(4,18,'President Xi arrived at Sanya to examine the development of super hybrid rice and seawater rice.','习近平主席到三亚考察超级杂交稻和海水稻发展。','I','President Xi|Sanya|super hybrid rice|seawater rice','I段写2018年4月习近平到三亚考察超级杂交稻种植进展和海水稻发展。','arrived to examine ↔ went to inspect|development ↔ advances/cultivation'),
  m(4,19,'Two-line hybrid rice yielded more than three-line hybrid rice with higher quality.','两系杂交稻比三系杂交稻产量更高、质量更好。','G','two-line|three-line|higher quality','G段写两系杂交稻产量比三系高5%—10%，且质量更好。','yielded more ↔ yield was 5%-10% higher|higher quality ↔ quality was better'),
  m(4,20,'The successful birth of three-line hybrid rice marked the first hybrid rice in the world, fulfilling Yuan Longping’s dream.','三系杂交稻成功诞生，成为世界首个杂交稻，实现袁隆平梦想。','E','three-line hybrid rice|first in world|dream','E段写1973年袁隆平实现梦想，培育出世界上第一个三系杂交水稻。','successful birth ↔ cultivated|fulfilling dream ↔ realized his dream'),
]
