// Small Matter - names of real molecules, by formula. Each entry: name ~ how the atoms join (SMILES) ~ melting point ~ boiling point, both measured, in °C.
// Names, structures and measured temperatures come from PubChem and other public tables, by way of the open-source "chemicals" library (MIT license, Caleb Bell and contributors).
(function (root) { 'use strict'; root.CATDATA = `C10H10	1,2-dihydronaphthalene~C1=CC=C2CCC=CC2=C1~-9~210	divinylbenzene~C=CC1=CC=CC=C1C=C~-67~200	1,3-divinylbenzene~C=CC1=CC=CC(C=C)=C1~-52~121	1-methyl-1H-indene~CC1C=CC2=CC=CC=C21~~199	1,4-dihydronaphthalene~C1=CC=C2CC=CCC2=C1~25~210	1-phenyl-1-butyne~CCC#CC1=CC=CC=C1~~88	p-divinylbenzene~C=CC1=CC=C(C=C)C=C1~30	4-phenyl-1-butyne~C#CCCC1=CC=CC=C1~~177	4-ethylphenylacetylene~C#CC1=CC=C(CC)C=C1	1-methyl-2-prop-1-ynyl-benzene~CC#CC1=CC=CC=C1C	1-methyl-4-prop-1-ynyl-benzene~CC#CC1=CC=C(C)C=C1	2-phenyl-1-methylenecyclopropane~C=C1CC1C1=CC=CC=C1	buta-1,3-dien-2-ylbenzene~C=CC(=C)C1=CC=CC=C1	1-methyl-3-prop-1-ynyl-benzene~CC#CC1=CC=CC(C)=C1	buta-2,3-dien-2-ylbenzene~C=C=C(C)C1=CC=CC=C1	3-methylindene~CC1=CCC2=CC=CC=C12~~198	1-phenyl-1,3-butadiene(z)~C=CC=CC1=CC=CC=C1~2	1-ethynyl-2,4-dimethyl-benzene~C#CC1=C(C)C=C(C)C=C1	1-(cycloprop-2-en-1-yl)-2-methylbenzene~CC1=CC=CC=C1C1C=C1	bullvalene~C1=CC2C3C=CC1C=CC23~96	buta-1,2-dienylbenzene~CC=C=CC1=CC=CC=C1	1-phenyl-1-cyclobutene~C1=CC=C(C2=CCC2)C=C1	bishomocubene~C1=CC2C3C4C1C1C2C3C41	cyclopropylidenemethylbenzene~C1=CC=C(C=C2CC2)C=C1	3,5-dimethylphenylacetylene~C#CC1=CC(C)=CC(C)=C1	2-methylindene~CC1=CC2=CC=CC=C2C1~80~209	6-methyl-1H-indene~CC1=CC2=C(C=CC2)C=C1~~207	1-methyleneindan~C=C1CCC2=CC=CC=C12	triquinacene~C1=CC2C=CC3C=CC1C23	3-phenylcyclobutene~C1=CC=C(C2C=CC2)C=C1	2-butynylbenzene~CC#CCC1=CC=CC=C1	2-methyleneindan~C=C1CC2=CC=CC=C2C1	1,4-dicyclopropylbuta-1,3-diyne~C(C#CC1CC1)#CC1CC1	diisopropenyldiacetylene~C=C(C)C#CC#CC(=C)C	2,3-dihydro-1H-1,3-methanoindene~C1=CC=C2C(=C1)C1CC2C1	4-methyl-1H-indene~CC1=C2C=CCC2=CC=C1~~209	7-methyl-1H-indene~CC1=C2CC=CC2=CC=C1~~209
C10H12	dicyclopentadiene~C1=CC2C3C=CC(C3)C2C1~32~170	1,2,3,4-tetrahydronaphthalene~C1=CC=C2CCCCC2=C1~-36~207	1-methyl-4-prop-1-en-2-yl-benzene~C=C(C)C1=CC=C(C)C=C1~-20~186	4-ethylstyrene~C=CC1=CC=C(CC)C=C1~-50~192	(2-methylpropenyl)benzene~CC(C)=CC1=CC=CC=C1~-51~189	o-ethylstyrene~C=CC1=CC=CC=C1CC~-76~189	1-methylindan~CC1CCC2=CC=CC=C21~~191	o-isopropenyltoluene~C=C(C)C1=CC=CC=C1C~~177	1-allyl-2-methylbenzene~C=CCC1=CC=CC=C1C~~175	2,4-dimethylstyrene~C=CC1=C(C)C=C(C)C=C1~-63	1-methyl-3-prop-1-en-2-yl-benzene~C=C(C)C1=CC=CC(C)=C1~~185	1-phenylbutene-2~CC=CCC1=CC=CC=C1~~182	p-allyltoluene~C=CCC1=CC=C(C)C=C1~240	4-phenyl-1-butene~C=CCCC1=CC=CC=C1~-70~183	2-methylprop-2-enylbenzene~C=C(C)CC1=CC=CC=C1	3-(allyl)toluene~C=CCC1=CC=CC(C)=C1~~186	2,5-dimethylstyrene~C=CC1=C(C)C=CC(C)=C1~-36	bishomobarrelene~C1=CC2C3CC3C1C1CC21	3-ethylstyrene~C=CC1=CC(CC)=CC=C1~-101~190	but-1-en-2-ylbenzene~C=C(CC)C1=CC=CC=C1~~190	1-ethenyl-3,5-dimethyl-benzene~C=CC1=CC(C)=CC(C)=C1~-60	1-phenyl-1-butene~CCC=CC1=CC=CC=C1~~188	5-methylindan~CC1=CC2=C(C=C1)CCC2	1-ethenyl-2,3-dimethylbenzene~C=CC1=CC=CC(C)=C1C	cyclopropylphenylmethane~C1=CC=C(CC2CC2)C=C1~5~188	2-methyl-2,3-dihydro-1H-indene~CC1CC2=CC=CC=C2C1	2-ethenyl-1,3-dimethyl-benzene~C=CC1=C(C)C=CC=C1C~49	4-ethenyl-1,2-dimethyl-benzene~C=CC1=CC(C)=C(C)C=C1	4-methylindan~CC1=C2CCCC2=CC=C1~86~205	1-phenyl-1-methylcyclopropane~CC1(C2=CC=CC=C2)CC1	1-methyl-2-phenylcyclopropane~CC1CC1C1=CC=CC=C1~~188	1,2,6,7-cyclodecatetraene~C1=CCCC=C=CCCC=1	isotetralin~C1=CCC2=C(C1)CC=CC2~42	cyclobutylbenzene~C1=CC=C(C2CCC2)C=C1	1-methyl-3-prop-1-enyl-benzene~CC=CC1=CC=CC(C)=C1	2,3-dihydro-1H-3a,7a-methanoindene~C1=CC23CCCC2(C=C1)C3	1-cyclopropyl-4-methylbenzene~CC1=CC=C(C2CC2)C=C1~~194	1-cyclopropyl-3-methylbenzene~CC1=CC(C2CC2)=CC=C1	1-cyclopropyl-2-methylbenzene~CC1=CC=CC=C1C1CC1	1-methyl-2-prop-1-enyl-benzene~CC=CC1=CC=CC=C1C	ethylcyclooctatetraene~CCC1=CC=CC=CC=C1
C10H12N2O	Serotonin~NCCC1=CNC2=C1C=C(O)C=C2~168~416
C10H12O2	Eugenol~C=CCC1=CC(OC)=C(O)C=C1~-8~254
C10H14	p-cymene~CC1=CC=C(C(C)C)C=C1~-68~177	isobutylbenzene~CC(C)CC1=CC=CC=C1~-52~173	tert-butylbenzene~CC(C)(C)C1=CC=CC=C1~-58~169	sec-butylbenzene~CCC(C)C1=CC=CC=C1~-83~174	m-cymene~CC1=CC(C(C)C)=CC=C1~-64~175	dihydrodicyclopentadiene~C1=CC2C3CCC(C3)C2C1~57	o-cymene~CC1=CC=CC=C1C(C)C~-71~178	1,2-diethylbenzene~CCC1=CC=CC=C1CC~-31~183	m-diethylbenzene~CCC1=CC=CC(CC)=C1~-84~181	1-ethyl-2,3-dimethylbenzene~CCC1=CC=CC(C)=C1C~-49~194	1,4-diethylbenzene~CCC1=CC=C(CC)C=C1~-43~184	1,2,3,4-tetramethylbenzene~CC1=C(C)C(C)=C(C)C=C1~-7~205	5-ethyl-m-xylene~CCC1=CC(C)=CC(C)=C1~-84~184	3-propyltoluene~CCCC1=CC=CC(C)=C1~-82~182	1-ethyl-2,4-dimethylbenzene~CCC1=C(C)C=C(C)C=C1~-63~188	1,2,4,5-tetramethylbenzene~CC1=CC(C)=C(C)C=C1C~79~197	isodurene~CC1=CC(C)=C(C)C(C)=C1~-24~198	4-ethyl-o-xylene~CCC1=CC(C)=C(C)C=C1~-67~189	2-propyltoluene~CCCC1=CC=CC=C1C~-60~185	4-propyltoluene~CCCC1=CC=C(C)C=C1~-64~183	2-ethyl-p-xylene~CCC1=C(C)C=CC(C)=C1~-54~186	2-ethyl-1,3-dimethyl-benzene~CCC1=C(C)C=CC=C1C~-16~190	1,2,3,4-tetramethylfulvene~C=C1C(C)=C(C)C(C)=C1C	butylbenzene~CCCCC1=CC=CC=C1~-88~183	2,3-dihydro-endo-dicyclopentadiene~C1=CC2CC1C1CCCC21	4-methyl-3a,4,7,7a-tetrahydro-1H-indene~CC1C=CCC2CC=CC12	1,5,8-p-menthatriene~C=C(C)C1C=CC(C)=CC1	1,5-decadiyne~C#CCCC#CCCCC	3-cyclopent-2-en-1-ylcyclopentene~C1=CC(C2C=CCC2)CC1	2,8-decadiyne~CC#CCCCCC#CC	1,9-decadiyne~C#CCCCCCCC#C	7-propan-2-ylcyclohepta-1,3,5-triene~CC(C)C1C=CC=CC=C1	4,6-decadiyne~CCCC#CC#CCCC	1,2,3,4,5,8-hexahydronaphthalene~C1=CCC2=C(C1)CCCC2	deca-1,4-diyne~C#CCC#CCCCCC	3,6-dimethylocta-2,6-dien-4-yne~CC=C(C)C#CC(C)=CC	1,3-dehydroadamantane~C1C2CC34CC1CC3(C2)C4	tetrahydrotriquinacene~C1=CC2CCC3CCC1C23
C10H14N2	Nicotine~CN1CCCC1C1=CC=CN=C1~-79~244
C10H14O	Thymol~CC1=CC(O)=C(C(C)C)C=C1~50~233
C10H16	Limonene~C=C(C)C1CC=C(C)CC1~-95~176	phellandrene~CC1=CCC(C(C)C)C=C1~238~173	pinene~CC1=CCC2CC1C2(C)C~-74~156	tetrahydrodicyclopentadiene~C1CC2C3CCC(C3)C2C1~77	alloocimene~CC=C(C)C=CC=C(C)C~-35~188	ocimene~C=CC(C)=CCC=C(C)C~~73	3-carene~CC1=CCC2C(C1)C2(C)C~72~170	camphene~C=C1C2CCC(C2)C1(C)C~52~158	gamma-terpinene~CC1=CCC(C(C)C)=CC1~-10~183	terpinolene~CC1=CCC(=C(C)C)CC1~~187	3-thujene~CC1=CCC2(C(C)C)CC12~~156	myrcene~C=CC(=C)CCC=C(C)C~~171	2-bornene~CC12C=CC(CC1)C2(C)C~113~146	terpinene~CC1=CC=C(C(C)C)CC1~~174	tricyclene~CC1(C)C2CC3C(C2)C31C~68~152	3,7-dimethylocta-1,3,7-triene~C=CC(C)=CCCC(=C)C~~81	sabinen~C=C1CCC2(C(C)C)CC12~~164	isolimonene~C=C(C)C1C=CC(C)CC1	adamantane~C1C2CC3CC1CC(C2)C3~270	carvestrene~C=C(C)C1C=C(C)CCC1~~176	2-carene~CC1=CC2C(CC1)C2(C)C	menogene~CC(C)=C1C=CC(C)CC1~~189	4-carene~CC1C=CC2C(C1)C2(C)C	1,2,3,4,5-pentamethylcyclopentadiene~CC1=C(C)C(C)C(C)=C1C	p-mentha-1(7),8-diene~C=C1CCC(C(=C)C)CC1	cyclofenchene~CC1(C)C2CC3C1C3(C)C2~~145	isocarvestrene~C=C(C)C1CCC=C(C)C1~~178	1,5,5,6-tetramethylcyclohexa-1,3-diene~CC1=CC=CC(C)(C)C1C	fenchene~C=C1CC2CCC1C2(C)C~142~154	1,3,5,5-tetramethyl-1,3-cyclohexadiene~CC1=CC(C)(C)CC(C)=C1~~153	1,2,3,4,5,6,7,8-octahydronaphthalene~C1CCC2=C(C1)CCCC2	3-methylene-1,5,5-trimethylcyclohexene~C=C1C=C(C)CC(C)(C)C1	p-mentha-1(7),3-diene~C=C1CC=C(C(C)C)CC1~~174	1,4-dimethyl-4-vinylcyclohexene~C=CC1(C)CC=C(C)CC1~~159	1,5,9-decatriene~C=CCCC=CCCC=C	1-cyclopentylcyclopentene~C1=C(C2CCCC2)CCC1~-81~191	2-methyl-6-methylidene-octa-1,7-diene~C=CC(=C)CCCC(=C)C	1-methyl-2-isopropenyl-1-vinylcyclobutane~C=CC1(C)CCC1C(=C)C	deca-1,3,7-triene~C=CC=CCCC=CCC	cyclodeca-1,5-diene~C1=CCCCCC=CCC1	5-decen-1-yne~C#CCCC=CCCCC	3,3,6,6-tetramethylcyclohexa-1,4-diene~CC1(C)C=CC(C)(C)C=C1~6	3-cyclopentylcyclopentene~C1=CC(C2CCCC2)CC1~-57~186	1,2,3,4,5,6,7,8-octahydroazulene~C1CCC2=C(CC1)CCC2	2-ethynyl-1,1,3,3-tetramethylcyclobutane~C#CC1C(C)(C)CC1(C)C	2-methyl-1-nonen-3-yne~C=C(C)C#CCCCCC	1,2,6,6-tetramethylcyclohexa-1,3-diene~CC1=C(C)C(C)(C)CC=C1	p-mentha-3,8-diene~C=C(C)C1=CCC(C)CC1~~185	2,6-dimethylocta-1,3,7-triene~C=CC(C)CC=CC(=C)C	1-methylidene-4-propan-2-ylidene-cyclohexane~C=C1CCC(=C(C)C)CC1	1,6-cyclodecadiene~C1=CCCCC=CCCC1	3-decen-1-yne~C#CC=CCCCCCC	dimethyloctatriene (mixed isomer)~C=CC(C)=CC=CC(C)C~~100	1,2-diethenyl-1,2-dimethylcyclobutane~C=CC1(C)CCC1(C)C=C	2-methyl-3-propan-2-yl-hex-2-en-4-yne~CC#CC(=C(C)C)C(C)C	1-decen-3-yne~C=CC#CCCCCCC~~75	1-decen-4-yne~C=CCC#CCCCCC	cyclodecyne~C1#CCCCCCCCC1~~204	perhydrotriquinacene~C1CC2CCC3CCC1C23	3,4-dimethyl-2,4,6-octatriene~CC=CC=C(C)C(C)=CC	1,5-dimethylcycloocta-1,5-diene~CC1=CCCC(C)=CCC1	2,5,6-trimethylhepta-1,3,6-triene~C=C(C)C=CC(C)C(=C)C
C10H16O	Camphor~CC12CCC(CC1=O)C2(C)C~179~204
C10H18	decalin~C1CCC2CCCCC2C1~-43~196	pinane~CC1CCC2CC1C2(C)C~-53~167	1-methyl-4-propan-2-yl-cyclohexene~CC1=CCC(C(C)C)CC1~132~170	bornane~CC12CCC(CC1)C2(C)C~158~161	3-menthene~CC1CC=C(C(C)C)CC1~26~166	carane~CC1CCC2C(C1)C2(C)C~~166	4-(tert-butyl)cyclohex-1-ene~CC(C)(C)C1CC=CCC1~~163	dihydromyrcene~C=CC(C)CCC=C(C)C~~166	cyclodecene~C1=CCCCCCCCC1~~195	1-methyl-4-prop-1-en-2-yl-cyclohexane~C=C(C)C1CCC(C)CC1~~173	fenchane~CC12CCC(C1)C(C)(C)C2~103~153	isocamphane~CC1C2CCC(C2)C1(C)C~88	hexahydrocarquejene~CC1=C(C(C)C)CCCC1	iso-citronellene~C=CCCC(C)C=C(C)C	2,6-dimethylocta-2,6-diene~CC=C(C)CCC=C(C)C	decahydroazulene~C1CCC2CCCC2CC1	di-t-butylacetylene~CC(C)(C)C#CC(C)(C)C~19	3,7-dimethyl-2,4-octadiene~CC=C(C)C=CCC(C)C	1-decyne~C#CCCCCCCCC~-44~174	cyclopentylcyclopentane~C1CCC(C2CCCC2)C1~-35~190	4-decyne~CCCC#CCCCCC	3-(2-methylpropyl)cyclohexene~CC(C)CC1C=CCCC1	1-butylcyclohexene~CCCCC1=CCCCC1~~179	1-tert-butyl-1-cyclohexene~CC(C)(C)C1=CCCCC1	2-p-menthene~CC1C=CC(C(C)C)CC1	5-decyne~CCCCC#CCCCC~-74~178	spiro(4-5)decane~C1CCC2(CC1)CCCC2~~190	1-isobutyl-1-cyclohexene~CC(C)CC1=CCCCC1	2,8-decadiene~CC=CCCCCC=CC	2,7-dimethyl-2,6-octadiene~CC(C)=CCCC=C(C)C~-74~167	7-methylnon-1-yne~C#CCCCCC(C)CC	deca-3,6-diene~CCC=CCC=CCCC	1,9-decadiene~C=CCCCCCCC=C~~164	2-decyne~CC#CCCCCCCC	3-butylcyclohexene~CCCCC1C=CCCC1	1-pentylcyclopentene~CCCCCC1=CCCC1	3-sec-butyl-1-cyclohexene~CCC(C)C1C=CCCC1	4-butylcyclohexene~CCCCC1CC=CCC1	3-pentylcyclopentene~CCCCCC1C=CCC1	1-(3-methylbutyl)cyclopentene~CC(C)CCC1=CCCC1~~168	3-isopentyl-1-cyclopentene~CC(C)CCC1C=CCC1	2,6-dimethyl 1,7-octadiene~C=CC(C)CCCC(=C)C	1,3-decadiene~C=CC=CCCCCCC~~169	1,4-decadiene~C=CCC=CCCCCC~~171	3-decyne~CCC#CCCCCCC~~47	7,7-dimethyl-3,4-octadiene~CCC=C=CCC(C)(C)C	2-ethenyl-1,1,3,3-tetramethylcyclobutane~C=CC1C(C)(C)CC1(C)C	m-menth-3(8)-ene~CC(C)=C1CCCC(C)C1~~174	o-menth-6-ene~CC1=CCCCC1C(C)C	1-methyl-2-propan-2-ylidene-cyclohexane~CC(C)=C1CCCCC1C~~161	2,5,5-trimethyl-2,6-heptadien~C=CC(C)(C)CC=C(C)C~~149	(3-methylbutylidene)cyclopentane~CC(C)CC=C1CCCC1	pentylidenecyclopentane~CCCCC=C1CCCC1	2,2-dimethyl-3-octyne~CCCCC#CC(C)(C)C	8-methyl-4-nonyne~CCCC#CCCC(C)C	2,6-dimethyl-2,5-octadiene~CCC(C)=CCC=C(C)C	3,6-dimethyl-2,6-octadiene~CC=C(C)CCC(C)=CC	propan-2-ylidenecycloheptane~CC(C)=C1CCCCCC1	3-tert-butylcyclohexene~CC(C)(C)C1C=CCCC1	3,4-decadiene~CCC=C=CCCCCC	ethylidenecyclooctane~CC=C1CCCCCCC1	4,5-dimethylocta-2,6-diene~CC=CC(C)C(C)C=CC~-65~153	methylenecyclononane~C=C1CCCCCCCC1~~169
C10H18O	Linalool~C=CC(C)(O)CCC=C(C)C~38~197	Geraniol~CC(C)=CCCC(C)=CCO~-15~229
C10H2	1,3,5,7,9-decapentayne~C#CC#CC#CC#CC#C
C10H20	1-decene~C=CCCCCCCCC~-66~171	p-menthane~CC1CCC(C(C)C)CC1~-90~172	2-decene~CC=CCCCCCCC~-94~173	5-decene~CCCCC=CCCCC~-73~171	sec-butylcyclohexane~CCC(C)C1CCCCC1~~179	1,1,3,5-tetramethylcyclohexane~CC1CC(C)CC(C)(C)C1~~156	1-methyl-3-propan-2-yl-cyclohexane~CC1CCCC(C(C)C)C1~~167	tert-butylcyclohexane~CC(C)(C)C1CCCCC1~-41~172	3-decene~CCC=CCCCCCC~-73	1-methyl-2-propylcyclohexane~CCCC1CCCCC1C~~176	pentylcyclopentane~CCCCCC1CCCC1~-83~180	3,7-dimethyl-1-octene~C=CC(C)CCCC(C)C~~155	2,2,5,5-tetramethylhex-3-ene~CC(C)(C)C=CC(C)(C)C~-4~151	4-decene~CCCC=CCCCCC	3,7-dimethyloct-2-ene~CC=C(C)CCCC(C)C	butylcyclohexane~CCCCC1CCCCC1~-75~181	isobutylcyclohexane~CC(C)CC1CCCCC1~-95~171	1,2,4,5-tetramethylcyclohexane~CC1CC(C)C(C)CC1C~~172	2,3-dimethyl-2-octene~CCCCCC(C)=C(C)C~-86~159	1,4-diethylcyclohexane~CCC1CCC(CC)CC1~~186	2-methyl-3-ethyl-2-heptene~CCCCC(CC)=C(C)C	1-methyl-2-propan-2-yl-cyclohexane~CC(C)C1CCCCC1C~~171	8-methylnon-1-ene~C=CCCCCCC(C)C	2,6-dimethyl-2-octene~CCC(C)CCC=C(C)C~~163	1-isopropyl-1-methylcyclohexane~CC(C)C1(C)CCCCC1	3,4-diethyl-2-hexene~CC=C(CC)C(CC)CC	1,2,3,4-tetramethylcyclohexane~CC1CCC(C)C(C)C1C~~84	2-methyl-1-nonene~C=C(C)CCCCCCC~-64~167	1,1,4-trimethylcycloheptane~CC1CCCC(C)(C)CC1	1-methyl-3-propylcyclohexane~CCCC1CCCC(C)C1~~173	4-propyl-3-heptene~CCC=C(CCC)CCC	2,2,4,4-tetramethyl-3-methylidene-pentane~C=C(C(C)(C)C)C(C)(C)C~-63~150	3-ethyl-2-methyl-1-heptene~C=C(C)C(CC)CCCC	2,3,5,5-tetramethylhex-2-ene~CC(C)=C(C)CC(C)(C)C~~156	3-methylbutylcyclopentane~CC(C)CCC1CCCC1~~169	1,3-diethylcyclohexane~CCC1CCCC(CC)C1~~173	2-methyl-2-nonene~CCCCCCC=C(C)C~~171	3,4,5,5-tetramethylhex-2-ene~CC=C(C)C(C)C(C)(C)C~~114	1,1,3,3-tetramethylcyclohexane~CC1(C)CCCC(C)(C)C1	1,1-diethylcyclohexane~CCC1(CC)CCCCC1~~178	cyclodecane~C1CCCCCCCCC1~10~202	ethylcyclooctane~CCC1CCCCCCC1~~191	1,2,3,5-tetramethylcyclohexane~CC1CC(C)C(C)C(C)C1~~163	2,3,4,4-tetramethylhex-2-ene~CCC(C)(C)C(C)=C(C)C~~162	3,4-diethyl-3-hexene~CCC(CC)=C(CC)CC~~158	2,3,4,5-tetramethylhex-3-ene~CC(=C(C)C(C)C)C(C)C	1-methyl-1-propylcyclohexane~CCCC1(C)CCCCC1~~174	1-methyl-4-propylcyclohexane~CCCC1CCC(C)CC1~~176	4-ethyl-3-octen~CCC=C(CC)CCCC~~161	2-methyl-3-nonene~CCCCCC=CC(C)C~~161	1,1,3,4-tetramethylcyclohexane~CC1CCC(C)(C)CC1C	3,5,5-trimethylhept-2-ene~CC=C(C)CC(C)(C)CC~~161	4-ethyloct-2-ene~CC=CC(CC)CCCC~~164
C10H20O	Menthol~CC1CCC(C(C)C)C(O)C1~42~214
C10H22	Decane~CCCCCCCCCC~-30~174	2-methylnonane~CCCCCCCC(C)C~-74~167	2-methyl-3-ethylheptane~CCCCC(CC)C(C)C	2,7-dimethyloctane~CC(C)CCCCC(C)C~-54~160	2,2,5,5-tetramethylhexane~CC(C)(C)CCC(C)(C)C~-13~137	3-methylnonane~CCCCCCC(C)CC~-85~168	2,3-dimethyloctane~CCCCCC(C)C(C)C~~164	5-ethyl-2-methylheptane~CCC(CC)CCC(C)C	2,6-dimethyloctane~CCC(C)CCCC(C)C~~158	3,3,5-trimethylheptane~CCC(C)CC(C)(C)CC~~157	2,2-dimethyloctane~CCCCCCC(C)(C)C~~154	3-ethyl-3-methylheptane~CCCCC(C)(CC)CC~~164	4-isopropylheptane~CCCC(CCC)C(C)C~~161	4-methylnonane~CCCCCC(C)CCC~-98~166	2,5-dimethyloctane~CCCC(C)CCC(C)C~~157	3,6-dimethyloctane~CCC(C)CCC(C)CC~~161	3,4,5-trimethylheptane~CCC(C)C(C)C(C)CC~~162	4-ethyl-2,2-dimethylhexane~CCC(CC)CC(C)(C)C~~147	3-ethyl-4-methylheptane~CCCC(C)C(CC)CC	3-ethyl-2,5-dimethylhexane~CCC(CC(C)C)C(C)C	2,2,3,3-tetramethylhexane~CCCC(C)(C)C(C)(C)C~-54~160	5-methylnonane~CCCCC(C)CCCC~-86~164	2,5,5-trimethylheptane~CCC(C)(C)CCC(C)C~~153	2,2,4,5-tetramethylhexane~CC(C)C(C)CC(C)(C)C~~148	2,4,4-trimethylheptane~CCCC(C)(C)CC(C)C~~150	3-ethyloctane~CCCCCC(CC)CC~~165	4,4-dimethyloctane~CCCCC(C)(C)CCC~~157	3,4-diethylhexane~CCC(CC)C(CC)CC~~160	2,3,4-trimethylheptane~CCCC(C)C(C)C(C)C~~156	2,4,6-trimethylheptane~CC(C)CC(C)CC(C)C~~147	4-propylheptane~CCCC(CCC)CCC~~167	3,3-dimethyloctane~CCCCCC(C)(C)CC~~160	3,5-dimethyloctane~CCCC(C)CC(C)CC~~159	4,5-dimethyloctane~CCCC(C)C(C)CCC~~163	2,3,5-trimethylheptane~CCC(C)CC(C)C(C)C	3,3,4-trimethylheptane~CCCC(C)C(C)(C)CC	2,4-dimethyl-3-isopropylpentane~CC(C)C(C(C)C)C(C)C~-82~157	4-ethyl-2,3-dimethyl-hexane~CCC(CC)C(C)C(C)C	4-ethyl-2,4-dimethyl-hexane~CCC(C)(CC)CC(C)C	4-ethyl-3,3-dimethyl-hexane~CCC(CC)C(C)(C)CC	2,2,3,4-tetramethylhexane~CCC(C)C(C)C(C)(C)C~~157	2,2,3,5-tetramethylhexane~CC(C)CC(C)C(C)(C)C~~149	2,3,3,4-tetramethylhexane~CCC(C)C(C)(C)C(C)C~~165	2,3,4,4-tetramethylhexane~CCC(C)(C)C(C)C(C)C~~162	2,3,4,5-tetramethylhexane~CC(C)C(C)C(C)C(C)C~~156	3-ethyl-2,2,4-trimethylpentane~CCC(C(C)C)C(C)(C)C~~155	2-methyl-3-propan-2-yl-hexane~CCCC(C(C)C)C(C)C	3-ethyl-2,4-dimethyl-hexane~CCC(C)C(CC)C(C)C	2,4-dimethyloctane~CCCCC(C)CC(C)C~~154	2,2,4-trimethylheptane~CCCC(C)CC(C)(C)C~~148	3,3,4,4-tetramethylhexane~CCC(C)(C)C(C)(C)CC~~170	4-ethyloctane~CCCCC(CC)CCC~~163	3,4-dimethyloctane~CCCCC(C)C(C)CC~~162	2,4,5-trimethylheptane~CCC(C)C(C)CC(C)C	3,3-diethylhexane~CCCC(CC)(CC)CC~~166	2,2,6-trimethylheptane~CC(C)CCCC(C)(C)C~-105~149	2,2,3,3,4-pentamethylpentane~CC(C)C(C)(C)C(C)(C)C~-36~166	2,2,3,4,4-pentamethylpentane~CC(C(C)(C)C)C(C)(C)C~-39~159	4-ethyl-4-methylheptane~CCCC(C)(CC)CCC	3,4,4-trimethylheptane~CCCC(C)(C)C(C)CC	3-ethyl-2,2-dimethylhexane~CCCC(CC)C(C)(C)C	2,2,5-trimethylheptane~CCC(C)CCC(C)(C)C	2,2,4,4-tetramethylhexane~CCC(C)(C)CC(C)(C)C	4-ethyl-2-methyl-heptane~CCCC(CC)CC(C)C	4-ethyl-3-methyl-heptane~CCCC(CC)C(C)CC	2,2,3-trimethylheptane~CCCCC(C)C(C)(C)C	2,3,3-trimethylheptane~CCCCC(C)(C)C(C)C~~160	3-ethyl-2,3-dimethyl-hexane~CCCC(C)(CC)C(C)C	3-ethyl-3,4-dimethyl-hexane~CCC(C)C(C)(CC)CC	2,3,3,5-tetramethylhexane~CC(C)CC(C)(C)C(C)C~~153	3,3-diethyl-2-methyl-pentane~CCC(CC)(CC)C(C)C	3-ethyl-2,2,3-trimethyl-pentane~CCC(C)(CC)C(C)(C)C~-42	3-ethyl-2,3,4-trimethyl-pentane~CCC(C)(C(C)C)C(C)C~~169	2,3,6-trimethylheptane~CC(C)CCC(C)C(C)C~~140
C10H6	1,4-diethynylbenzene~C#CC1=CC=C(C#C)C=C1~96	1,3-diethynylbenzene~C#CC1=CC=CC(C#C)=C1	1,2-diethynylbenzene~C#CC1=CC=CC=C1C#C
C10H8	Naphthalene~C1=CC=C2C=CC=CC2=C1~80~218	azulene~C1=CC=C2C=CC=C2C=C1~99~249	1,2,3-metheno-1H-indene,2,3-dihydro~C1=CC=C2C(=C1)C1C3C2C13	2-methylene-2H-indene~C=C1C=C2C=CC=CC2=C1
C12H22O11	Sucrose (table sugar)~OCC1OC(OC2(CO)OC(CO)C(O)C2O)C(O)C(O)C1O~181
C13H16N2O2	Melatonin~COC1=CC2=C(C=C1)NC=C2CCNC(C)=O~117
C13H18O2	Ibuprofen~CC(C)CC1=CC=C(C(C)C(=O)O)C=C1~75
C16H18N2O4S	Penicillin G~CC1(C)SC2C(NC(=O)CC3=CC=CC=C3)C(=O)N2C1C(=O)O~82
C16H32O2	Palmitic acid~CCCCCCCCCCCCCCCC(=O)O~62~351
C18H27NO3	Capsaicin~COC1=C(O)C=CC(CNC(=O)CCCCC=CC(C)C)=C1~65
C18H34O2	Oleic acid~CCCCCCCCC=CCCCCCCCC(=O)O~14~360
C27H46O	Cholesterol~CC(C)CCCC(C)C1CCC2C3CC=C4CC(O)CCC4(C)C3CCC12C~148~459
C2Cl2	dichloroethyne~ClC#CCl~-66~33
C2Cl2F2	1,1-dichloro-2,2-difluoroethylene~FC(F)=C(Cl)Cl~-116~19	1,2-dichloro-1,2-difluoroethene~FC(Cl)=C(F)Cl~-130~21
C2Cl2F2H2	1,2-dichloro-1,1-difluoroethane~FC(F)(Cl)CCl~-101~47	1,1-dichloro-2,2-difluoroethane~FC(F)C(Cl)Cl	1,2-dichloro-1,2-difluoroethane~FC(Cl)C(F)Cl~-101~60	1,1-dichloro-1,2-difluoroethane~FCC(F)(Cl)Cl
C2Cl2F2O	chlorodifluoroacetyl chloride~O=C(Cl)C(F)(F)Cl~~34
C2Cl2F3H	2,2-dichloro-1,1,1-trifluoroethane~FC(F)(F)C(Cl)Cl~-107~28	1,2-dichloro-1,1,2-trifluoroethane~FC(Cl)C(F)(F)Cl~-78~30	1,1-dichloro-1,2,2-trifluoroethane~FC(F)C(F)(Cl)Cl~~30
C2Cl2F4	dichlorotetrafluoroethane~FC(F)(Cl)C(F)(F)Cl~-93~4	1,1-dichlorotetrafluoroethane~FC(F)(F)C(F)(Cl)Cl~-57~3
C2Cl2FH	1,2-dichloro-1-fluoroethene~FC(Cl)=CCl~~35
C2Cl2FH3	1,1-dichloro-1-fluoroethane~CC(F)(Cl)Cl~-103~32	1,1-dichloro-2-fluoroethane~FCC(Cl)Cl	1,2-dichloro-1-fluoroethane~FC(Cl)CCl~-60~74
C2Cl2FHO	2-chloro-2-fluoroacetyl chloride~O=C(Cl)C(F)Cl~~70
C2Cl2H2	1,2-dichloroethylene~ClC=CCl~-50~48	vinylidene chloride~C=C(Cl)Cl~-122~32
C2Cl2H2N2O2	dichloroglyoxime~O=NC(Cl)=C(Cl)NO
C2Cl2H2O	chloroacetyl chloride~O=C(Cl)CCl~-22~106	dichloroacetaldehyde~O=CC(Cl)Cl~-37~90
C2Cl2H2O2	dichloroacetic acid~O=C(O)C(Cl)Cl~12~193	chloromethyl chloroformate~O=C(Cl)OCCl~~107
C2Cl2H2OS	dichlorothiolacetic acid~O=C(S)C(Cl)Cl
C2Cl2H3NO	2,2-dichloroacetamide~NC(=O)C(Cl)Cl~99~234
C2Cl2H3NO2	N,N-dichloroglycine~O=C(O)CN(Cl)Cl
C2Cl2H4	1,2-dichloroethane~ClCCCl~-36~83	1,1-dichloroethane~CC(Cl)Cl~-97~56
C2Cl2H4O	bis(chloromethyl) ether~ClCOCCl~-41~104	dichloromethyl methyl ether~COC(Cl)Cl~~86	2,2-dichloroethanol~OCC(Cl)Cl~~147
C2Cl2H4O2	1,2-dichloroethyl hydroperoxide~OOC(Cl)CCl
C2Cl2H4S	dichloromethyl methyl sulfide~CSC(Cl)Cl
C2Cl2H5N	2,2-dichloroethanamine~NCC(Cl)Cl
C2Cl2H5O2P	ethyl dichlorophosphate~CCOP(=O)(Cl)Cl~-42
C2Cl2H5OP	ethyl dichlorophosphite~CCOP(Cl)Cl~~118
C2Cl2H5P	dichloroethylphosphine~CCP(Cl)Cl~~114
C2Cl2H6NP	dimethylphosphoramidous dichloride~CN(C)P(Cl)Cl
C2Cl2H6Si	dichlorodimethylsilane~C[Si](C)(Cl)Cl~-16~70
C2Cl2HN	dichloroacetonitrile~N#CC(Cl)Cl~~112
C2Cl2N2S	3,4-dichloro-1,2,5-thiadiazole~ClC1=NSN=C1Cl	3,5-dichloro-1,2,4-thiadiazole~ClC1=NSC(Cl)=N1
C2Cl2O	dichloroketene~O=C=C(Cl)Cl
C2Cl2O2	oxalyl chloride~O=C(Cl)C(=O)Cl~-16~64
C2Cl3F	trichlorofluoroethylene~FC(Cl)=C(Cl)Cl~-109~71
C2Cl3F2H	1,2,2-trichloro-1,1-difluoroethane~FC(F)(Cl)C(Cl)Cl~-150~72	1,1,2-trichloro-1,2-difluoroethane~FC(Cl)C(F)(Cl)Cl~-174~73	1,1,1-trichloro-2,2-difluoroethane~FC(F)C(Cl)(Cl)Cl~~75
C2Cl3F3	1,1,2-trichlorotrifluoroethane~FC(F)(Cl)C(F)(Cl)Cl~-36~48	1,1,1-trichlorotrifluoroethane~FC(F)(F)C(Cl)(Cl)Cl~14~46
C2Cl3F4HSi	trichloro(1,1,2,2-tetrafluoroethyl)silane~FC(F)C(F)(F)[Si](Cl)(Cl)Cl
C2Cl3FH2	1-fluoro-1,2,2-trichloroethane~FC(Cl)C(Cl)Cl~~102	1,1,2-trichloro-1-fluoroethane~FC(Cl)(Cl)CCl~-105~88	1,1,1-trichloro-2-fluoroethane~FCC(Cl)(Cl)Cl~~86
C2Cl3FO	trichloroacetic fluoride~O=C(F)C(Cl)(Cl)Cl~~67
C2Cl3H	trichloroethylene~ClC=C(Cl)Cl~-85~87
C2Cl3H2NO	trichloroacetamide~NC(=O)C(Cl)(Cl)Cl~142~240	N-(2,2,2-trichloroethylidene)hydroxylamine~ON=CC(Cl)(Cl)Cl
C2Cl3H3	1,1,1-trichloroethane~CC(Cl)(Cl)Cl~-30~74	1,1,2-trichloroethane~ClCC(Cl)Cl~-36~113
C2Cl3H3O	2,2,2-trichloroethanol~OCC(Cl)(Cl)Cl~19~151
C2Cl3H3Si	vinyltrichlorosilane~C=C[Si](Cl)(Cl)Cl~-95~91
C2Cl3H4NO	1-amino-2,2,2-trichloroethanol~NC(O)C(Cl)(Cl)Cl~73
C2Cl3H4O4P	triclofos~O=P(O)(O)OCC(Cl)(Cl)Cl~120
C2Cl3H4P	chloro-bis(chloromethyl)phosphane~ClCP(Cl)CCl
C2Cl3H5OSi	trichloro(ethoxy)silane~CCO[Si](Cl)(Cl)Cl~-135~102
C2Cl3H5Si	dichloro(chloromethyl)methylsilane~C[Si](Cl)(Cl)CCl~121~122	ethyltrichlorosilane~CC[Si](Cl)(Cl)Cl~-106~99
C2Cl3H6NSi	N-methyl-N-trichlorosilylmethanamine~CN(C)[Si](Cl)(Cl)Cl
C2Cl3HO	chloral~O=CC(Cl)(Cl)Cl~-57~98	dichloroacetyl chloride~O=C(Cl)C(Cl)Cl~~108	trichloro-oxirane~ClC1OC1(Cl)Cl
C2Cl3HO2	trichloroacetic acid~O=C(O)C(Cl)(Cl)Cl~59~198
C2Cl3N	trichloroacetonitrile~N#CC(Cl)(Cl)Cl~-42~86
C2Cl3NO	trichloromethyl isocyanate~O=C=NC(Cl)(Cl)Cl
C2Cl3NS	trichloromethyl thiocyanate~N#CSC(Cl)(Cl)Cl
C2Cl4	tetrachloroethylene~ClC(Cl)=C(Cl)Cl~-22~121
C2Cl4F2	tetrachloro-1,2-difluoroethane~FC(Cl)(Cl)C(F)(Cl)Cl~27~93	1,1,1,2-tetrachloro-2,2-difluoroethane~FC(F)(Cl)C(Cl)(Cl)Cl~41~96
C2Cl4FH	1-fluoro-1,1,2,2-tetrachloroethane~FC(Cl)(Cl)C(Cl)Cl~-83~117	1,1,1,2-tetrachloro-2-fluoroethane~FC(Cl)C(Cl)(Cl)Cl~-95~117
C2Cl4H2	1,1,2,2-tetrachloroethane~ClC(Cl)C(Cl)Cl~-42~146	1,1,1,2-tetrachloroethane~ClCC(Cl)(Cl)Cl~-70~130
C2Cl4H2Si	1-chlorovinyltrichlorosilane~C=C(Cl)[Si](Cl)(Cl)Cl~124
C2Cl4H4P2	1,2-bis(dichlorophosphino)ethane~ClP(Cl)CCP(Cl)Cl
C2Cl4H4Si	trichloro(2-chloroethyl)silane~ClCC[Si](Cl)(Cl)Cl~~152	(dichloromethyl)methyldichlorosilane~C[Si](Cl)(Cl)C(Cl)Cl~-43~149	1-chloroethyltrichlorosilane~CC(Cl)[Si](Cl)(Cl)Cl~~136
C2Cl4H6Si2	1,1,2,2-tetrachloro-1,2-dimethyldisilane~C[Si](Cl)(Cl)[Si](C)(Cl)Cl~~154
C2Cl4O	tetrachlorooxirane~ClC1(Cl)OC1(Cl)Cl	trichloroacetyl chloride~O=C(Cl)C(Cl)(Cl)Cl~-32~118
C2Cl5F	pentachlorofluoroethane~FC(Cl)(Cl)C(Cl)(Cl)Cl~101~138
C2Cl5H	pentachloroethane~ClC(Cl)C(Cl)(Cl)Cl~-29~161
C2Cl5H2O2P	2,2,2-trichloroethyl phosphorodichloridate~O=P(Cl)(Cl)OCC(Cl)(Cl)Cl
C2Cl5H2OP	2,2,2-trichloroethyl phosphorodichloridite~ClP(Cl)OCC(Cl)(Cl)Cl
C2Cl5H3Si	1,2-dichloroethyltrichlorosilane~ClCC(Cl)[Si](Cl)(Cl)Cl~~181
C2Cl5HS	1,2,2-tetrachloroethylsulfenyl chloride~ClSC(Cl)(Cl)C(Cl)Cl
C2Cl6	hexachloroethane~ClC(Cl)(Cl)C(Cl)(Cl)Cl~187
C2Cl6H4Si2	1,2-bis(trichlorosilyl)ethane~Cl[Si](Cl)(Cl)CC[Si](Cl)(Cl)Cl~24~201
C2Cl6Si2	bis(trichlorosilyl)acetylene~Cl[Si](Cl)(Cl)C#C[Si](Cl)(Cl)Cl
C2ClF2H	2-chloro-1,1-difluoroethylene~FC(F)=CCl~-138~-19	1-chloro-1,2-difluoroethene~FC=C(F)Cl~~-15
C2ClF2H2NO	chlorodifluoroacetamide~NC(=O)C(F)(F)Cl~78
C2ClF2H3	1-chloro-1,1-difluoroethane~CC(F)(F)Cl~-130~-9	2-chloro-1,1-difluoroethane~FC(F)CCl~~35
C2ClF2HO2	chlorodifluoroacetic acid~O=C(O)C(F)(F)Cl~25~122
C2ClF2N	chlorodifluoroacetonitrile~N#CC(F)(F)Cl~148
C2ClF3	chlorotrifluoroethylene~FC(F)=C(F)Cl~-158~-28
C2ClF3H2	2-chloro-1,1,1-trifluoroethane~FC(F)(F)CCl~-105~6	1-chloro-1,1,2-trifluoroethane~FCC(F)(F)Cl~~16	1-chloro-1,2,2-trifluoroethane~FC(F)C(F)Cl~~17
C2ClF3H2S	chloromethyl trifluoromethyl sulfide~FC(F)(F)SCCl
C2ClF3N2	3-chloro-3-trifluoromethyldiazirine~FC(F)(F)C1(Cl)N=N1
C2ClF3O	trifluoroacetyl chloride~O=C(Cl)C(F)(F)F~-146~-27	chlorodifluoroacetyl fluoride~O=C(F)C(F)(F)Cl~~-18
C2ClF3S2	trifluoromethyl chloromethanedithioate~FC(F)(F)SC(=S)Cl
C2ClF4H	2-chloro-1,1,1,2-tetrafluoroethane~FC(Cl)C(F)(F)F~-199~-12	1-chloro-1,1,2,2-tetrafluoroethane~FC(F)C(F)(F)Cl~-117~-13
C2ClF5	chloropentafluoroethane~FC(F)(F)C(F)(F)Cl~-99~-39
C2ClF6P	bis(trifluoromethyl)chlorophosphine~FC(F)(F)P(Cl)C(F)(F)F
C2ClFH2	1-chloro-2-fluoroethene~FC=CCl~~-4	fluorochloroethylene~C=C(F)Cl~~-1
C2ClFH2O	fluoroacetyl chloride~O=C(Cl)CF~~72
C2ClFH2O2	chlorofluoroacetic acid~O=C(O)C(F)Cl~152~162
C2ClFH4	1-chloro-1-fluoroethane~CC(F)Cl	1-chloro-2-fluoroethane~FCCCl~~53
C2ClH	chloroethyne~C#CCl~-126~-30
C2ClH2N	chloroacetonitrile~N#CCCl~~108
C2ClH2N3	3-chloro-1,2,4-triazole~ClC1=NC=NN1~168
C2ClH2NS	chloromethyl thiocyanate~N#CSCCl~~185
C2ClH3	Vinyl chloride~C=CCl~-154~-14
C2ClH3N2	3-chloro-3-methyldiazirine~CC1(Cl)N=N1
C2ClH3N2O	3-chloro-3-methoxydiazirine~COC1(Cl)N=N1
C2ClH3O	chloroacetaldehyde~O=CCCl~-16~87	acetyl chloride~CC(=O)Cl~-113~51	chlorooxirane~ClC1CO1~~48
C2ClH3O2	chloroacetic acid~O=C(O)CCl~62~189	methyl chloroformate~COC(=O)Cl~-61~70
C2ClH3O2S	methoxycarbonylsulfenyl chloride~COC(=O)SCl
C2ClH3OS	methyl chlorothiolformate~CSC(=O)Cl	chlorothiolacetic acid~O=C(S)CCl
C2ClH4N	1-chloroaziridine~ClN1CC1
C2ClH4NO	chloroacetamide~NC(=O)CCl~121~225	N-chloroacetamide~CC(=O)NCl~110
C2ClH4O2P	2-chloro-1,3,2-dioxaphospholane~ClP1OCCO1
C2ClH4O3P	2-chloro-1,3,2-dioxaphospholane-2-oxide~O=P1(Cl)OCCO1~12
C2ClH5	chloroethane~CCCl~-138~12
C2ClH5N2O	chloroacetyl hydrazine~NNC(=O)CCl
C2ClH5O	2-chloroethanol~OCCCl~-68~126	chloromethyl methyl ether~COCCl~-103~59	ethyl hypochlorite~CCOCl~~36
C2ClH5O2	2-chloroethane-1,1-diol~OC(O)CCl~~84
C2ClH5S	chloromethyl methyl sulfide~CSCCl~~105	2-chloroethanethiol~SCCCl~~113
C2ClH6N	dimethylchloramine~CN(C)Cl	2-chloroethylamine~NCCCl
C2ClH6O2P	dimethylchlorophosphite~COP(Cl)OC
C2ClH6O3P	dimethyl phosphorochloridate~COP(=O)(Cl)OC
C2ClH6P	chloro(dimethyl)phosphine~CP(C)Cl~-2~77
C2ClH7Si	chlorodimethylsilane~C[SiH](C)Cl~-111~35
C2ClHN2S	5-chloro-1,2,3-thiadiazole~ClC1=CN=NS1
C2ClHO	chloroketene~O=C=CCl
C2F2	difluoroethyne~FC#CF~~-15
C2F2H2	vinylidene fluoride~C=C(F)F~-144~-85	1,2-difluoroethene~FC=CF
C2F2H2O	fluoroacetyl fluoride~O=C(F)CF~~51
C2F2H2O2	difluoroacetic acid~O=C(O)C(F)F~-1~133
C2F2H3NO	2,2-difluoroacetamide~NC(=O)C(F)F~52
C2F2H4	1,1-difluoroethane~CC(F)F~-119~-24	1,2-difluoroethane~FCCF~~26
C2F2H4O	difluoro(methoxy)methane~COC(F)F~~-4	2,2-difluoroethanol~OCC(F)F~-28~96
C2F2H5N	2,2-difluoroethylamine~NCC(F)F~~68
C2F2H6NP	(dimethylamino)difluorophosphine~CN(C)P(F)F~-88~50
C2F2H6Si	difluorodimethylsilane~C[Si](C)(F)F~-87~2
C2F2O2	ethanedioyl difluoride~O=C(F)C(=O)F~~26
C2F3H	trifluoroethylene~FC=C(F)F~-78~-59
C2F3H2NO	trifluoroacetamide~NC(=O)C(F)(F)F~74~162
C2F3H3	1,1,1-trifluoroethane~CC(F)(F)F~-112~-47	1,1,2-trifluoroethane~FCC(F)F~-84~4
C2F3H3N2	methyl(trifluoromethyl)diazene~CN=NC(F)(F)F~~48
C2F3H3O	2,2,2-trifluoroethanol~OCC(F)(F)F~-44~74	trifluoromethoxymethane~COC(F)(F)F~-149~-24
C2F3H3S	methyl(trifluoromethyl) sulfide~CSC(F)(F)F	2,2,2-trifluoroethanethiol~FC(F)(F)CS
C2F3H3S2	methyl trifluoromethyl disulfide~CSSC(F)(F)F
C2F3H4N	2,2,2-trifluoroethylamine~NCC(F)(F)F~~36
C2F3H5N2	2,2,2-trifluoroethylhydrazine~NNCC(F)(F)F~~104
C2F3H5Si	ethyltrifluorosilane~CC[Si](F)(F)F
C2F3H6NSi	N-methyl-N-trifluorosilylmethanamine~CN(C)[Si](F)(F)F
C2F3HO	trifluoroacetaldehyde~O=CC(F)(F)F~~-20
C2F3HO2	trifluoroacetic acid~O=C(O)C(F)(F)F~-15~72
C2F3HOS	trifluorothiolacetic acid~O=C(S)C(F)(F)F
C2F3N	cyanotrifluoromethane~N#CC(F)(F)F~303
C2F4	Tetrafluoroethylene~FC(F)=C(F)F~-131~-76
C2F4H2	R-134a~FCC(F)(F)F~-103~-26	1,1,2,2-tetrafluoroethane~FC(F)C(F)F~-89~-20
C2F4H2O	difluoromethoxy(difluoro)methane~FC(F)OC(F)F~~6
C2F4H4N2O	1,2-bis(difluoroamino)ethanol~OC(CN(F)F)N(F)F
C2F4O	trifluoroacetyl fluoride~O=C(F)C(F)(F)F~~-59
C2F5H	pentafluoroethane~FC(F)C(F)(F)F~-101~-48
C2F5HO	(difluoromethoxy)(trifluoro)methane~FC(F)OC(F)(F)F~-157~-35
C2F6	perfluoroethane~FC(F)(F)C(F)(F)F~-100~-78
C2F6HN	1,1,1-trifluoro-N-(trifluoromethyl)methanamine~FC(F)(F)NC(F)(F)F
C2F6HOP	bis(trifluoromethyl)phosphinous acid~OP(C(F)(F)F)C(F)(F)F
C2F6HP	bis(trifluoromethyl)phosphane~FC(F)(F)PC(F)(F)F
C2F6N2	bis(trifluoromethyl)diazene~FC(F)(F)N=NC(F)(F)F~~-32
C2F6O2	di(trifluoromethyl)peroxide~FC(F)(F)OOC(F)(F)F~~-36
C2F6S	bis(trifluoromethyl) sulfide~FC(F)(F)SC(F)(F)F
C2F6S2	bis(trifluoromethyl) disulfide~FC(F)(F)SSC(F)(F)F~~35
C2F7N	perfluoroethanamine~FN(F)C(F)(F)C(F)(F)F~-183~-34
C2FH	fluoroacetylene~C#CF~200
C2FH2N	fluoroacetonitrile~N#CCF~~82
C2FH3	vinyl fluoride~C=CF~-160~-72
C2FH3O	acetyl fluoride~CC(=O)F~-84~22	fluoroacetaldehyde~O=CCF~~21
C2FH4NO	fluoroacetamide~NC(=O)CF~108
C2FH5	ethyl fluoride~CCF~-143~-38
C2FH5O	2-fluoroethanol~OCCF~-26~85	methoxymethyl fluoride~COCF~~-4
C2FH6N	2-fluoroethylamine~NCCF
C2FH6P	dimethyl fluorophosphine~CP(C)F
C2H10OSi2	methyl(methylsilyloxy)silane~C[SiH2]O[SiH2]C~-138~34
C2H10Si2	methyl(methylsilyl)silane~C[SiH2][SiH2]C~~60
C2H2	acetylene~C#C~-81
C2H2N2	methylidenecyanamide~C=NC#N
C2H2N2O	1,2,5-oxadiazole~C1=NON=C1~116	1,3,4-oxadiazole~C1=NN=CO1~~150
C2H2N2S	1,2,5-thiadiazole~C1=NSN=C1~-50~94	1,3,4-thiadiazole~C1=NN=CS1~42~204	1,2,4-thiadiazole~C1=NC=NS1~~121
C2H2N2S2	2-mercapto-1,3,4-thiadiazole~S=C1NN=CS1~143
C2H2N2S3	bismuthiol i~S=C1NNC(=S)S1~168	xanthane hydride~NC1=NC(=S)SS1
C2H2N4	1,2,4,5-tetrazine~C1=NN=CN=N1~99~118
C2H2N8	5,5'-bitetrazole~N1=NC(C2=NNN=N2)=NN1
C2H2O	ethenone~C=C=O~-151~-50	ethynol~C#CO	oxirene~C1=CO1
C2H2O2	glyoxal~O=CC=O~15~50
C2H2O3	glyoxylic acid~O=CC(=O)O~98	formic anhydride~O=COC=O
C2H2O4	Oxalic acid~O=C(O)C(=O)O~190
C2H2OS	ethynesulfenic acid~C#CSO
C2H2S	ethenethione~C=C=S	ethynethiol~C#CS
C2H2S2	1,2-dithiete~C1=CSS1
C2H2S3	1,3-dithietane-2-thione~S=C1SCS1
C2H3N	acetonitrile~CC#N~-44~82	ethenimine~C=C=N	2H-azirine~C1=NC1
C2H3N3	1H-1,2,4-triazole~C1=NC=NN1~120~204	1H-1,2,3-triazole~C1=NNN=C1~23~204
C2H3N3O	2,4-dihydro-3H-1,2,4-triazol-3-one~OC1=NNC=N1~234	cyanourea~N#CNC(N)=O~100	methylnitrosocyanamide~CN(C#N)N=O
C2H3N3O2	urazole~O=C1NNC(=O)N1~250
C2H3N3S	1H-1,2,4-triazole-3-thiol~S=C1N=CNN1~222	2-amino-1,3,4-thiadiazole~NC1=NN=CS1~191	1,2,4-thiadiazol-5-amine~NC1=NC=NS1	3,4-dihydro-1,2,4-triazole-5-thione~S=C1N=NCN1
C2H3N3S2	2-amino-5-mercapto-1,3,4-thiadiazole~NC1=NNC(=S)S1~243
C2H3NO	methyl isocyanate~CN=C=O~-45~38	glycolonitrile~N#CCO~-72~183	methylcyanate~COC#N~-30~44	nitrosoethylene~C=CN=O
C2H3NO2	diformamide~O=CNC=O~41
C2H3NO3	oxamic acid~NC(=O)C(=O)O~209	nitrosyl acetate~CC(=O)ON=O
C2H3NS	methyl isothiocyanate~CN=C=S~36~119	methyl thiocyanate~CSC#N~-2~133	mercaptoacetonitrile~N#CCS
C2H3P	ethynylphosphane~C#CP
C2H4	ethene~C=C~-169~-104
C2H4N2	aminoacetonitrile~N#CCN~101	2,3-diazabutadiene~C=NN=C~-48	3-methyl-1,2-diazirine~CC1N=N1
C2H4N2O	hydroxymethylcyanamide~N#CNCO
C2H4N2O2	1,2-diformylhydrazine~O=CNNC=O~161	oxamide~NC(=O)C(N)=O~299	formylurea~NC(=O)NC=O~168	glyoxime~O=NC=CNO~178
C2H4N2O4	dihydroxyglyoxime~O=C(NO)C(=O)NO~82
C2H4N2S2	dithiooxamide~NC(=S)C(N)=S~170
C2H4N2S4	thiuram disulfide~NC(=S)SSC(N)=S~150
C2H4N4	3-amino-1,2,4-triazole~NC1=NC=NN1~156	cyanoguanidine~N#CN=C(N)N~207	4-amino-4H-1,2,4-triazole~NN1C=NN=C1~81	5-methyl-1H-tetrazole~CC1=NNN=N1~146	1-methyltetrazole~CN1C=NN=N1	2-methyltetrazole~CN1N=CN=N1~10	1,4-dihydro-1,2,4,5-tetrazine~C1=NNC=NN1
C2H4N4O	5-methoxytetrazole~COC1=NNN=N1~159
C2H4N4O2	azodicarboxamide~NC(=O)N=NC(N)=O~225	p-urazine~O=C1NNC(=O)NN1
C2H4N4S	5-mercapto-1-methyltetrazole~CN1NN=NC1=S~126	3-amino-5-mercapto-1,2,4-triazole~NC1=NC(=S)NN1~303
C2H4O	ethenol~C=CO~250	Ethylene oxide~C1CO1~-112~11	Acetaldehyde~CC=O~-123~21
C2H4O2	acetic acid~CC(=O)O~17~118	glycolaldehyde~O=CCO~97	methyl formate~COC=O~-100~32	ethene-1,2-diol~OC=CO	1,3-dioxetane~C1OCO1	1,2-dioxetane~C1COO1
C2H4O2S	mercaptoacetic acid~O=C(O)CS~-16
C2H4O3	glycolic acid~O=C(O)CO~80~100	peracetic acid~CC(=O)OO~0~110	methyl hydrogen carbonate~COC(=O)O	1,2,4-trioxolane~C1OCOO1	1,2,3-trioxolane~C1COOO1
C2H4O3S	ethylene sulfite~O=S1OCCO1~-11~173
C2H4O4S	ethylene sulfate~O=S1(=O)OCCO1~99
C2H4OS	thioacetic acid~CC(=O)S~-17~93	ethenesulfenic acid~C=CSO	mercaptoacetaldehyde~O=CCS~151
C2H4S	thiirane~C1CS1~-109~55	ethanethial~CC=S
C2H4S2	ethane(dithioic) acid~CC(=S)S	1,3-dithietane~C1SCS1~106
C2H4S3	1,2,4-trithiolane~C1SCSS1~74
C2H4S4	1,2,4,5-tetrathiane~C1SSCSS1~132
C2H4S5	lenthionine~C1SSCSSS1~60
C2H4Si	ethynylsilane~C#C[SiH3]~~-22
C2H5N	aziridine~C1CN1~-78~54	ethenamine~C=CN	ethanimine~CC=N	N-methylmethanimine~C=NC
C2H5N3O2	N-methyl-N-nitrosourea~CN(N=O)C(N)=O~124	biuret~NC(=O)NC(N)=O~190	oxamic hydrazide~NNC(=O)C(N)=O~221
C2H5N3OS	1-formyl-3-thiosemicarbazide~NC(=S)NNC=O~176
C2H5N3S2	dithiobiuret~NC(=S)NC(N)=S~181
C2H5N5	guanazole~NC1=NNC(N)=N1~212	1-methyl-1,2,3,4-tetrazol-5-amine~CN1N=NN=C1N~222	5-amino-2-methyl-2H-tetrazole~CN1N=NC(N)=N1~105	5-methylamino-1H-tetrazole~CNC1=NNN=N1
C2H5N7	5-guanylaminotetrazole~NC(N)=NC1=NNN=N1
C2H5NO	N-methylformamide~CNC=O~-2~186	acetamide~CC(N)=O~80~222	acetaldoxime~CC=NO~25~115	nitrosoethane~CCN=O
C2H5NO2	Glycine~NCC(=O)O~290	acetohydroxamic acid~CC(=O)NO~90	ethyl nitrite~CCON=O~~18	methyl carbamate~COC(N)=O~55~191	glycolamide~NC(=O)CO~120
C2H5NO3	(aminooxy)acetic acid~NOCC(=O)O~138
C2H5NOS	aminothioacetic acid~NCC(=O)S~154
C2H5NS	thioacetamide~CC(N)=S~113
C2H5O4P	ethenyl dihydrogen phosphate~C=COP(=O)(O)O
C2H5O5P	acetyl phosphate~CC(=O)OP(=O)(O)O
C2H5O6P	phosphoglycolic acid~O=C(O)COP(=O)(O)O
C2H5P	vinyl phosphine~C=CP	phosphirane~C1CP1
C2H6	ethane~CC~-183~-89
C2H6N2	ethanimidamide~CC(=N)N~-35	dimethyldiazene~CN=NC~-78~2
C2H6N2O	N-nitrosodimethylamine~CN(C)N=O~~146	acethydrazide~CC(=O)NN~67~137	glycinamide~NCC(N)=O~68	methylformylhydrazine~CN(N)C=O~220	methylurea~CNC(N)=O~101	methylazoxymethane~CN=NOC
C2H6N2O2	(hydroxymethyl)urea~N=C(O)NCO~111	methyl carbazate~COC(=O)NN~73	N-hydroxyglycinamide~NCC(=O)NO	N-methoxyurea~CONC(N)=O
C2H6N2O3	N-methyl-N-(hydroperoxymethyl)nitrosamine~CN(COO)N=O
C2H6N2OS	(hydroxymethyl)thiourea~NC(=S)NCO~104	2-mercaptoacetohydrazide~NNC(=O)CS
C2H6N2S	N-methylthiourea~CNC(N)=S~119
C2H6N2S2	methyl dithiocarbazate~CSC(=S)NN
C2H6N4O	dicyandiamidine~NC(=O)N=C(N)N~105	N-methyl-N'-nitrosoguanidine~CN=C(N)NN=O~95
C2H6N4O2	biurea~NC(=O)NNC(N)=O~248	oxalyl dihydrazide~NNC(=O)C(=O)NN~244
C2H6N4S	amidinothiourea~NC(=S)N=C(N)N~171
C2H6N4S2	2,5-dithiobiurea~NC(=S)NNC(N)=S~214
C2H6N6S	4-amino-3-hydrazino-5-mercapto-1,2,4-triazole~NNC1=NNC(=S)N1N~228
C2H6O	ethanol~CCO~-114~78	Dimethyl ether~COC~-141~-25
C2H6O2	Ethylene glycol~OCCO~-13~197	methylperoxymethane~COOC~-100~-3	ethyl hydroperoxide~CCOO~-100~95	ethane-1,1-diol~CC(O)O
C2H6O3S	dimethyl sulfite~COS(=O)OC~~126
C2H6O4	hydroxymethylperoxymethanol~OCOOCO~63
C2H6O4S	dimethyl sulfate~COS(=O)(=O)OC~-32~186	sulfovinic acid~CCOS(=O)(=O)O
C2H6OS	2-mercaptoethanol~OCCS~-100~150
C2H6S	Dimethyl sulfide~CSC~-98~37	Ethanethiol~CCS~-148~35
C2H6S2	1,2-ethanedithiol~SCCS~-41~144	dimethyl disulfide~CSSC~-85~110	(methylthio)methanethiol~CSCS	ethanedithiol~CC(S)S
C2H6S3	dimethyl trisulfide~CSSSC~-68
C2H6S4	dimethyl tetrasulfide~CSSSSC
C2H6S5	dimethyl pentasulfide~CSSSSSC
C2H6Si	vinylsilane~C=C[SiH3]~-172~-23
C2H6Si2	2-silanylethynylsilane~[SiH3]C#C[SiH3]
C2H7N	Dimethylamine~CNC~-93~7	ethanamine~CCN~-81~17
C2H7N3	1-methylguanidine~CN=C(N)N~199	N-(methyldiazenyl)methanamine~CN=NNC
C2H7N3O	aminoacethydrazide~NCC(=O)NN	1-amino-3-methylurea~CNC(=O)NN~112
C2H7N3S	4-methylthiosemicarbazide~CNC(=S)NN~136
C2H7N5	biguanide~N=C(N)N=C(N)N~136
C2H7N5O2	1,5-diaminobiuret~NNC(=O)NC(=O)NN~200
C2H7NO	ethanolamine~NCCO~10~170	N,o-dimethylhydroxylamine~CNOC~97	N,N-dimethylhydroxylamine~CN(C)O~100	N-hydroxyethanamine~CCNO~56
C2H7NO2	2-(aminooxy)ethanol~NOCCO
C2H7NO4S	2-aminoethyl hydrogen sulfate~NCCOS(=O)(=O)O~162
C2H7NS	2-aminoethanethiol~NCCS~100~130
C2H7O4P	ethyl dihydrogen phosphate~CCOP(=O)(O)O~42	dimethyl hydrogen phosphate~COP(=O)(O)OC
C2H7O5P	2-hydroxyethyl dihydrogen phosphate~O=P(O)(O)OCCO
C2H7P	dimethylphosphine~CPC~~25	ethylphosphane~CCP~~25
C2H8N2	ethylenediamine~NCCN~11~117	1,1-dimethylhydrazine~CN(C)N~-57~62	1,2-dimethylhydrazine~CNNC~-9~82	ethylhydrazine~CCNN~115
C2H8N2O	2-hydroxyethylhydrazine~NNCCO~-70~219
C2H8NO4P	2-aminoethyl dihydrogen phosphate~NCCOP(=O)(O)O~242
C2H8O2Si	dimethylsilanediol~C[Si](C)(O)O~97	dimethoxysilane~CO[SiH2]OC~46
C2H8OSi	dimethylsilanol~C[SiH](C)O	methylsilylmethanol~C[SiH2]CO
C2H8P2	1,2-bis(phosphino)ethane~PCCP
C2H8Si	dimethylsilane~C[SiH2]C~-150~-20
C2H9NSi	N-methyl-N-silanyl-methanamine~CN(C)[SiH3]
C2HN3	dicyanamide~N#CNC#N
C2HN5	5-cyanotetrazole~N#CC1=NNN=N1
C2HNO	cyanoformaldehyde~N#CC=O
C2HNS	methanethioyl cyanide~N#CC=S
C2HNS2	aziridinedithione~S=C1NC1=S
C2N2	ethanedinitrile~N#CC#N~-28~-21
C2N2O	cyanogen isocyanate~N#CN=C=O
C2N2S	sulfur dicyanide~N#CSC#N	cyanogen isothiocyanate~N#CN=C=S
C2N2S2	thiocyanogen~N#CSSC#N
C2N2S3	dicyanotrisulfide~N#CSSSC#N
C2N4	diazenedicarbonitrile~N#CN=NC#N
C2S2	ethenedithione~S=C=C=S
C3Cl2F2H4O	methoxyflurane~COC(F)(F)C(Cl)Cl~-35~105
C3Cl2F3H	1,2-dichloro-3,3,3-trifluoropropene~FC(F)(F)C(Cl)=CCl	1,1-dichloro-3,3,3-trifluoroprop-1-ene~FC(F)(F)C=C(Cl)Cl~-87~54
C3Cl2F3H3	3,3-dichloro-1,1,1-trifluoropropane~FC(F)(F)CC(Cl)Cl~-93~72	2,3-dichloro-1,1,1-trifluoropropane~FC(F)(F)C(Cl)CCl~~77
C3Cl2F4	1,2-dichlorotetrafluoropropene~FC(Cl)=C(Cl)C(F)(F)F~-137~47
C3Cl2F4H2	1,1-dichloro-1,3,3,3-tetrafluoropropane~FC(F)(F)CC(F)(Cl)Cl
C3Cl2F4H4Si	dichloromethyl(1,1,2,2-tetrafluoroethyl)silane~C[Si](Cl)(Cl)C(F)(F)C(F)F~~95
C3Cl2F4O	1,3-dichlorotetrafluoroacetone~O=C(C(F)(F)Cl)C(F)(F)Cl~~44
C3Cl2F5H	3,3-dichloro-1,1,1,2,2-pentafluoropropane~FC(F)(F)C(F)(F)C(Cl)Cl~-94~50	1,2-dichloro-1,1,3,3,3-pentafluoropropane~FC(F)(F)C(Cl)C(F)(F)Cl~~50	1,3-dichloro-1,1,2,2,3-pentafluoropropane~FC(Cl)C(F)(F)C(F)(F)Cl~-97~55	1,2-dichloro-1,2,3,3,3-pentafluoropropane~FC(Cl)C(F)(Cl)C(F)(F)F~~56
C3Cl2FH5	1,1-dichloro-1-fluoropropane~CCC(F)(Cl)Cl	1,2-dichloro-2-fluoropropane~CC(F)(Cl)CCl~-92~89
C3Cl2H2N2	4,5-dichloroimidazole~ClC1=C(Cl)NC=N1~181
C3Cl2H2O2	malonyl chloride~O=C(Cl)CC(=O)Cl	3,3-dichloroacrylic acid~O=C(O)C=C(Cl)Cl
C3Cl2H2O3	4,5-dichloro-1,3-dioxolan-2-one~O=C1OC(Cl)C(Cl)O1~~178
C3Cl2H3N	2,3-dichloropropionitrile~N#CC(Cl)CCl~243
C3Cl2H4	1,3-dichloropropene~ClC=CCCl~-84~111	2,3-dichloro-1-propene~C=C(Cl)CCl~10~93	1,1-dichloropropene~CC=C(Cl)Cl~~76	1,2-dichloropropene~CC(Cl)=CCl~~75	3,3-dichloroprop-1-ene~C=CC(Cl)Cl~~82	1,1-dichlorocyclopropane~ClC1(Cl)CC1~-37~76
C3Cl2H4O	1,3-dichloroacetone~O=C(CCl)CCl~45~173	1,1-dichloroacetone~CC(=O)C(Cl)Cl~~120	3-chloropropionyl chloride~O=C(Cl)CCCl~-32~144	dcpo~ClCC1OC1Cl	2,3-dichloropropanal~O=CC(Cl)CCl	2-chloropropionyl chloride~CC(Cl)C(=O)Cl~~144	3,3-dichloro-2-propene-1-ol~OCC=C(Cl)Cl	2,3-dichloro-2-propen-1-ol~OCC(Cl)=CCl~80~146
C3Cl2H4O2	dalapon~CC(Cl)(Cl)C(=O)O~20~188	2-chloroethyl chloroformate~O=C(Cl)OCCCl~~155	2,3-dichloropropionic acid~O=C(O)C(Cl)CCl~50~210	1-chloroethyl chloroformate~CC(Cl)OC(=O)Cl~56~118	methyl dichloroacetate~COC(=O)C(Cl)Cl~-52~127
C3Cl2H5NO2	N,N-dichlorourethane~CCOC(=O)N(Cl)Cl
C3Cl2H6	1,2-dichloropropane~CC(Cl)CCl~-100~96	1,1-dichloropropane~CCC(Cl)Cl~~88	1,3-dichloropropane~ClCCCCl~-99~121	2,2-dichloropropane~CC(C)(Cl)Cl~-34~70
C3Cl2H6O	1,3-dichloro-2-propanol~OC(CCl)CCl~-4~171	2,3-dichloro-1-propanol~OCC(Cl)CCl~~176	1,2-dichloro-1-methoxyethane~COC(Cl)CCl~~132	1,1-dichloro-2-propanol~CC(O)C(Cl)Cl	3,3-dichloropropanol~OCCC(Cl)Cl
C3Cl2H6O2	1,3-dichloropropane-2,2-diol~OC(O)(CCl)CCl
C3Cl2H6Si	dichloromethylvinylsilane~C=C[Si](C)(Cl)Cl~-78~94	1,1-dichlorosilacyclobutane~Cl[Si]1(Cl)CCC1~~114
C3Cl2H7O2P	1-dichlorophosphoryloxypropane~CCCOP(=O)(Cl)Cl
C3Cl2H7P	3,3-dichloropropylphosphane~PCCC(Cl)Cl
C3Cl2H8Si	chloro(chloromethyl)dimethylsilane~C[Si](C)(Cl)CCl~-75~116	ethylmethyldichlorosilane~CC[Si](C)(Cl)Cl~~101
C3Cl2H9NSi	1,1-dichloro-N,N,1-trimethylsilanamine~CN(C)[Si](C)(Cl)Cl
C3Cl2HN	a,b-dichloroacrylonitrile~N#CC(Cl)=CCl
C3Cl2HNO2	dichloroacetyl isocyanate~O=C=NC(=O)C(Cl)Cl
C3Cl2N2	dichloromalononitrile~N#CC(Cl)(Cl)C#N~~97
C3Cl3F3	1,1,2-trichloro-3,3,3-trifluoroprop-1-ene~FC(F)(F)C(Cl)=C(Cl)Cl~-115~88
C3Cl3F3H2	1,1,1-trichloro-3,3,3-trifluoropropane~FC(F)(F)CC(Cl)(Cl)Cl~-42~95	trichlorotrifluoropropane~FC(F)(F)C(Cl)(Cl)CCl	2,3,3-trichloro-1,1,1-trifluoropropane~FC(F)(F)C(Cl)C(Cl)Cl
C3Cl3F3H4Si	(3,3,3-trifluoropropyl)trichlorosilane~FC(F)(F)CC[Si](Cl)(Cl)Cl~~114
C3Cl3F3O	1,1,3-trichlorotrifluoroacetone~O=C(C(F)(F)Cl)C(F)(Cl)Cl~~84	1,1,1-trichloro-3,3,3-trifluoroacetone~O=C(C(F)(F)F)C(Cl)(Cl)Cl~~84
C3Cl3F4H	1,3,3-trichloro-1,1,2,2-tetrafluoropropane~FC(F)(Cl)C(F)(F)C(Cl)Cl~~92
C3Cl3H2N	2,2,3-trichloropropionitrile~N#CC(Cl)(Cl)CCl~~154
C3Cl3H2NO	chloral cyanohydrin~N#CC(O)C(Cl)(Cl)Cl~61
C3Cl3H3	1,1,3-trichloropropene~ClCC=C(Cl)Cl~~132	trichloropropene~CC(Cl)=C(Cl)Cl~~118	1,2,3-trichloroprop-1-ene~ClC=C(Cl)CCl	3,3,3-trichloroprop-1-ene~C=CC(Cl)(Cl)Cl~-30~112
C3Cl3H3O	2-(trichloromethyl)oxirane~ClC(Cl)(Cl)C1CO1~~149	1,1,1-trichloroacetone~CC(=O)C(Cl)(Cl)Cl~~149	1,1,3-trichloroacetone~O=C(CCl)C(Cl)Cl~~172	trichloroallyl alcohol~OCC(Cl)=C(Cl)Cl	2,2,3-trichloropropanal~O=CC(Cl)(Cl)CCl~-50	2,3-dichloropropionyl chloride~O=C(Cl)C(Cl)CCl~~142	trichloropropylene~ClCC1(Cl)OC1Cl
C3Cl3H3O2	chloropon~O=C(O)C(Cl)(Cl)CCl~66~140	methyl trichloroacetate~COC(=O)C(Cl)(Cl)Cl~-17~152
C3Cl3H3O3	3,3,3-trichloro-2-hydroxypropanoic acid~O=C(O)C(O)C(Cl)(Cl)Cl~125
C3Cl3H3OS3	trichloromethyl methyl perthioxanthate~COC(=S)SSC(Cl)(Cl)Cl
C3Cl3H4NO	methyl 2,2,2-trichloroacetimidate~COC(=N)C(Cl)(Cl)Cl~-30~148	2,2,3-trichloropropanamide~NC(=O)C(Cl)(Cl)CCl~57
C3Cl3H4NO2	chloralformamide~O=CNC(O)C(Cl)(Cl)Cl~120	trichloroethyl carbamate~NC(=O)OCC(Cl)(Cl)Cl~64
C3Cl3H4NSi	trichloro(2-cyanoethyl)silane~N#CCC[Si](Cl)(Cl)Cl~32	(1-cyanoethyl)trichlorosilane~CC(C#N)[Si](Cl)(Cl)Cl
C3Cl3H5	1,2,3-trichloropropane~ClCC(Cl)CCl~-14~158	1,1,1-trichloropropane~CCC(Cl)(Cl)Cl~~45	1,1,2-trichloropropane~CC(Cl)C(Cl)Cl~~133	1,2,2-trichloropropane~CC(Cl)(Cl)CCl~~123	1,1,3-trichloropropane~ClCCC(Cl)Cl~-59~146
C3Cl3H5N2O2	chloralurea~NC(=O)NC(O)C(Cl)(Cl)Cl~150
C3Cl3H5O	isopral~CC(O)C(Cl)(Cl)Cl~47~159
C3Cl3H5O2	2,2,2-trichloro-1-methoxyethanol~COC(O)C(Cl)(Cl)Cl~~99
C3Cl3H5Si	allyltrichlorosilane~C=CC[Si](Cl)(Cl)Cl~35~118
C3Cl3H7Si	propyltrichlorosilane~CCC[Si](Cl)(Cl)Cl~~124	2-chloroethylmethyldichlorosilane~C[Si](Cl)(Cl)CCCl~~157	di(chloromethyl)methylchlorosilane~C[Si](Cl)(CCl)CCl~172~172	(dichloromethyl)dimethylchlorosilane~C[Si](C)(Cl)C(Cl)Cl~-48~149	trichloro(1-methylethyl)silane~CC(C)[Si](Cl)(Cl)Cl	1-chloroethylmethyldichlorosilane~CC(Cl)[Si](C)(Cl)Cl~~136
C3Cl3H9Si2	1,1,2-trichloro-1,2,2-trimethyldisilane~C[Si](C)(Cl)[Si](C)(Cl)Cl~~1556
C3Cl3HO	2,3,3-trichloropropenal~O=CC(Cl)=C(Cl)Cl~10~164
C3Cl3HO2	trichloroacrylic acid~O=C(O)C(Cl)=C(Cl)Cl~76~222
C3Cl3N	trichloroacrylonitrile~N#CC(Cl)=C(Cl)Cl~19~152
C3Cl3N3	cyanuric chloride~ClC1=NC(Cl)=NC(Cl)=N1~146~192
C3Cl3NO2	trichloroacetyl isocyanate~O=C=NC(=O)C(Cl)(Cl)Cl~138
C3Cl4	tetrachlorocyclopropene~ClC1=C(Cl)C1(Cl)Cl~~130
C3Cl4F2	1,1,2,3-tetrachloro-3,3-difluoroprop-1-ene~FC(F)(Cl)C(Cl)=C(Cl)Cl~-102~128
C3Cl4F3H	1,1,3,3-tetrachloro-2,2,3-trifluoropropane~FC(Cl)(Cl)C(F)(F)C(Cl)Cl~~127
C3Cl4H2	tetrachloropropene~ClCC(Cl)=C(Cl)Cl~~167	1,2,3,3-tetrachloropropene~ClC=C(Cl)C(Cl)Cl~~162
C3Cl4H2O	tetrachloroacetone~O=C(CCl)C(Cl)(Cl)Cl~65~183	1,1,3,3-tetrachloroacetone~O=C(C(Cl)Cl)C(Cl)Cl~~183
C3Cl4H2O2	2,2,2-trichloroethyl chloroformate~O=C(Cl)OCC(Cl)(Cl)Cl~1~172
C3Cl4H4	1,1,2,3-tetrachloropropane~ClCC(Cl)C(Cl)Cl~~181	1,2,2,3-tetrachloropropane~ClCC(Cl)(Cl)CCl~~165	1,1,1,2-tetrachloropropane~CC(Cl)C(Cl)(Cl)Cl~-64~151	1,1,1,3-tetrachloropropane~ClCCC(Cl)(Cl)Cl~~159	1,1,2,2-tetrachloropropane~CC(Cl)(Cl)C(Cl)Cl~~153	1,1,3,3-tetrachloropropane~ClC(Cl)CC(Cl)Cl
C3Cl4H6Si	(3-chloropropyl)trichlorosilane~ClCCC[Si](Cl)(Cl)Cl~~182
C3Cl4O	tcat~O=C(Cl)C(Cl)=C(Cl)Cl~~158
C3Cl4O3	4,4,5,5-tetrachloro-1,3-dioxolan-2-one~O=C1OC(Cl)(Cl)C(Cl)(Cl)O1~~165
C3Cl5F2H	1,1-difluoro-1,2,2,3,3-pentachloro propane~FC(F)(Cl)C(Cl)(Cl)C(Cl)Cl	1,1,1,3,3-pentachloro-2,2-difluoropropane~FC(F)(C(Cl)Cl)C(Cl)(Cl)Cl~~174
C3Cl5FO	1,1,1,3,3-pentachloro-3-fluoroacetone~O=C(C(F)(Cl)Cl)C(Cl)(Cl)Cl~~164
C3Cl5H	1H-pentachloropropene~ClC(Cl)=C(Cl)C(Cl)Cl~14~185	pentachlorocyclopropane~ClC1C(Cl)(Cl)C1(Cl)Cl
C3Cl5H3	1,1,1,3,3-pentachloropropane~ClC(Cl)CC(Cl)(Cl)Cl~~179	1,1,2,3,3-pentachloropropane~ClC(Cl)C(Cl)C(Cl)Cl~-10~199	1,1,1,2,3-pentachloropropane~ClCC(Cl)C(Cl)(Cl)Cl~180	1,1,2,2,3-pentachloropropane~ClCC(Cl)(Cl)C(Cl)Cl~~191
C3Cl5HO	pentachloroacetone~O=C(C(Cl)Cl)C(Cl)(Cl)Cl~2~192
C3Cl5HO2	1,2,2,2-tetrachloroethyl carbonochloridate~O=C(Cl)OC(Cl)C(Cl)(Cl)Cl
C3Cl6	hexachloropropene~ClC(Cl)=C(Cl)C(Cl)(Cl)Cl~-73~214	hexachlorocyclopropane~ClC1(Cl)C(Cl)(Cl)C1(Cl)Cl
C3Cl6FH	1,1,1,2,2,3-hexachloro-3-fluoropropane~FC(Cl)C(Cl)(Cl)C(Cl)(Cl)Cl~~210
C3Cl6H2	1,1,2,2,3,3-hexachloropropane~ClC(Cl)C(Cl)(Cl)C(Cl)Cl~~218	1,1,1,3,3,3-hexachloropropane~ClC(Cl)(Cl)CC(Cl)(Cl)Cl~-27~206	1,1,1,2,2,3-hexachloropropane~ClCC(Cl)(Cl)C(Cl)(Cl)Cl
C3Cl6O	hexachloroacetone~O=C(C(Cl)(Cl)Cl)C(Cl)(Cl)Cl~-1~203
C3Cl7H	1,1,1,2,2,3,3-heptachloropropane~ClC(Cl)C(Cl)(Cl)C(Cl)(Cl)Cl~29~248	1,1,1,2,3,3,3-heptachloropropane~ClC(C(Cl)(Cl)Cl)C(Cl)(Cl)Cl~11~249
C3ClF2H3O2	methyl chlorodifluoroacetate~COC(=O)C(F)(F)Cl~~80
C3ClF2H5	1-chloro-2,2-difluoropropane~CC(F)(F)CCl~-56~55
C3ClF3H2	1-chloro-3,3,3-trifluoropropene~FC(F)(F)C=CCl~~18
C3ClF3H4	3-chloro-1,1,1-trifluoropropane~FC(F)(F)CCCl~-94~45
C3ClF3H4O	2-chloro-1,1,2-trifluoroethyl methyl ether~COC(F)(F)C(F)Cl~~71
C3ClF4H	1-chloro-2,3,3,3-tetrafluoroprop-1-ene~FC(=CCl)C(F)(F)F~~15	1-chloro-1,3,3,3-tetrafluoropropene~FC(Cl)=CC(F)(F)F~~17	3-chloro-1,1,3,3-tetrafluoroprop-1-ene~FC(F)=CC(F)(F)Cl
C3ClF4H3	3-chloro-1,1,2,2-tetrafluoropropane~FC(F)C(F)(F)CCl~-110~50
C3ClF4HO	1-chloro-1,1,3,3-tetrafluoropropan-2-one~O=C(C(F)F)C(F)(F)Cl
C3ClF5	3-chloropentafluoropropene~FC(F)=C(F)C(F)(F)Cl~~8	2-chloropentafluoropropene~FC(F)=C(Cl)C(F)(F)F~-130~7
C3ClF5H2	3-chloro-1,1,1,2,2-pentafluoropropane~FC(F)(F)C(F)(F)CCl~~27	1-chloro-1,1,3,3,3-pentafluoropropane~FC(F)(F)CC(F)(F)Cl~~28
C3ClF5H2O	enflurane~FC(F)OC(F)(F)C(F)Cl~~57	isoflurane~FC(F)OC(Cl)C(F)(F)F~48
C3ClF5O	chloropentafluoroacetone~O=C(C(F)(F)F)C(F)(F)Cl~-133~8	pentafluoropropionyl chloride~O=C(Cl)C(F)(F)C(F)(F)F~~10
C3ClF6H	2-chloro-1,1,1,3,3,3-hexafluoropropane~FC(F)(F)C(Cl)C(F)(F)F~15	1-chloro-1,1,2,2,3,3-hexafluoropropane~FC(F)C(F)(F)C(F)(F)Cl~~21	1-chloro-1,1,2,3,3,3-hexafluoropropane~FC(C(F)(F)F)C(F)(F)Cl~~17
C3ClFH4	3-chloro-2-fluoroprop-1-ene~C=C(F)CCl
C3ClFH4O2	2-fluoroethyl chloroformate~O=C(Cl)OCCF~~130
C3ClFH6	2-chloro-2-fluoropropane~CC(C)(F)Cl~-110~35	1-chloro-1-fluoropropane~CCC(F)Cl
C3ClH2N	2-chloroacrylonitrile~C=C(Cl)C#N~-65~88
C3ClH2NO	2-cyanoacetyl chloride~N#CCC(=O)Cl
C3ClH2NO2	chloroacetyl isocyanate~O=C=NC(=O)CCl~~52
C3ClH2NS	2-chlorothiazole~ClC1=NC=CS1~85
C3ClH3	propargyl chloride~C#CCCl~-78~56	1-chloroallene~C=C=CCl	1-chloroprop-1-yne~CC#CCl
C3ClH3N2	2-chloro-1H-imidazole~ClC1=NC=CN1~162	4-chloroimidazole~ClC1=CN=CN1~120
C3ClH3N2S	5-chlorothiazol-2-amine~NC1=NC=C(Cl)S1~110
C3ClH3O	acryloyl chloride~C=CC(=O)Cl~76
C3ClH3O2	2-chloroacrylic acid~C=C(Cl)C(=O)O~66~178	vinyl chloroformate~C=COC(=O)Cl~~93	2-chloromalonaldehyde~O=CC(Cl)C=O	2-oxopropanoyl chloride~CC(=O)C(=O)Cl
C3ClH3O3	methyl oxalyl chloride~COC(=O)C(=O)Cl~~119	4-chloro-1,3-dioxolan-2-one~O=C1OCC(Cl)O1~110~213
C3ClH4N	3-chloropropionitrile~N#CCCCl~-51~176	2-chloropropionitrile~CC(Cl)C#N~54~121
C3ClH4N3	3-chloro-5-methyl-1H-1,2,4-triazole~CC1=NC(Cl)=NN1	3-chloro-1-methyl-1H-1,2,4-triazole~CN1C=NC(Cl)=N1	5-chloro-1-methyl-1H-1,2,4-triazole~CN1N=CN=C1Cl	3-chloro-4-methyl-4H-1,2,4-triazole~CN1C=NN=C1Cl
C3ClH4N5	2-chloro-4,6-diamino-1,3,5-triazine~NC1=NC(N)=NC(Cl)=N1~330
C3ClH4NO	2-chloroethyl isocyanate~O=C=NCCCl~144	3-chlorolactonitrile~N#CC(O)CCl
C3ClH4NS	2-chloroethyl isothiocyanate~S=C=NCCCl	2-chloroethyl thiocyanate~N#CSCCCl
C3ClH5	1-chloroprop-1-ene~CC=CCl~-99~37	allyl chloride~C=CCCl~-136~45	2-chloropropene~C=C(C)Cl~-137~23	chlorocyclopropane~ClC1CC1~-98~43
C3ClH5N2O2	chloro(methyl)glyoxime~O=NC=C(CCl)NO~184
C3ClH5O	epichlorohydrin~ClCC1CO1~-26~118	chloroacetone~CC(=O)CCl~-44~116	2-chloropropanal~CC(Cl)C=O~~86	1-chloro-1,2-epoxypropane~CC1OC1Cl	2-chloro-2-propen-1-ol~C=C(Cl)CO~~154	3-chloroallyl alcohol~OCC=CCl	3-chloropropanal~O=CCCCl~~130	propionyl chloride~CCC(=O)Cl~-94~80
C3ClH5O2	ethyl chloroformate~CCOC(=O)Cl~-81~91	2-chloropropionic acid~CC(Cl)C(=O)O~-12~185	methyl chloroacetate~COC(=O)CCl~-32~130	3-chloropropanoic acid~O=C(O)CCCl~41~200	methoxyacetyl chloride~COCC(=O)Cl~~112	chloromethyl acetate~CC(=O)OCCl~~116
C3ClH5O3	3-chloro-2-hydroxypropanoic acid~O=C(O)C(O)CCl~77
C3ClH5O3S	4-(chloromethyl)-1,3,2-dioxathiolane 2-oxide~O=S1OCC(CCl)O1
C3ClH5OS	ethyl chlorothioformate~CCSC(=O)Cl~~136	o-ethyl chloromethanethioate~CCOC(=S)Cl~~128
C3ClH5S	2-(chloromethyl)thiirane~ClCC1CS1~~95
C3ClH6N3O2	1-(2-chloroethyl)-1-nitrosourea~NC(=O)N(CCCl)N=O~78
C3ClH6N5	1-(2-chloroethyl)-1,2,3,4-tetrazol-5-amine~NC1=NN=NN1CCCl~152
C3ClH6NO	dimethylcarbamoyl chloride~CN(C)C(=O)Cl~-33~154	2-chloropropionamide~CC(Cl)C(N)=O~82	2-chloro-N-methylacetamide~CNC(=O)CCl~46	3-chloropropionamide~NC(=O)CCCl~102	2-chloro-2-nitrosopropane~CC(C)(Cl)N=O
C3ClH6NO2	2-chloroethyl carbamate~NC(=O)OCCCl~76	3-chloro-l-alanine~NC(CCl)C(=O)O~166	2-chloro-N-(hydroxymethyl)acetamide~O=C(CCl)NCO~102
C3ClH6NS	dimethylthiocarbamoyl chloride~CN(C)C(=S)Cl~42
C3ClH7	2-chloropropane~CC(C)Cl~-117~35	1-chloropropane~CCCCl~-123~46
C3ClH7N2O	methyl-2-chloraethylnitrosamin~CN(CCCl)N=O
C3ClH7NOP	2-chloro-3-methyl-1,3,2-oxazaphospholidine~CN1CCOP1Cl
C3ClH7O	3-chloro-1-propanol~OCCCCl~-20~149	1-chloro-2-propanol~CC(O)CCl~~124	2-chloropropanol~CC(Cl)CO~~134	chloromethyl ethyl ether~CCOCCl~~83	2-chloroethyl methyl ether~COCCCl~91	1-chloroethylmethyl ether~COC(C)Cl
C3ClH7O2	3-chloro-1,2-propanediol~OCC(O)CCl~34~221	2-chloropropane-1,3-diol~OCC(Cl)CO	chloropropane diol-1,3~OCCC(O)Cl
C3ClH7S	2-chloroethyl methyl sulfide~CSCCCl~~140	3-chloro-1-propanethiol~SCCCCl~~145
C3ClH8N	N-chloroisopropylamine~CC(C)NCl
C3ClH8NO	1-amino-3-chloropropan-2-ol~NCC(O)CCl~102
C3ClH9O2Si	methyldimethoxychlorosilane~CO[Si](C)(Cl)OC~~94
C3ClH9OSi	chloro-methoxy-dimethylsilane~CO[Si](C)(C)Cl~~77
C3ClH9Si	chlorotrimethylsilane~C[Si](C)(C)Cl~-55~58
C3ClHO	propioloyl chloride~C#CC(=O)Cl~~74
C3ClN	chlorocyanoacetylene~N#CC#CCl~42
C3F2H2	1,1-difluoropropa-1,2-diene~C=C=C(F)F	3,3-difluoroprop-1-yne~C#CC(F)F
C3F2H2O	2-fluoroacryloyl fluoride~C=C(F)C(=O)F~~60
C3F2H4	1,1-difluoroprop-1-ene~CC=C(F)F	1,2-difluorocyclopropane~FC1CC1F
C3F2H4O	1,3-difluoroacetone~O=C(CF)CF~~102
C3F2H4O2	2,2-difluoropropanoic acid~CC(F)(F)C(=O)O~43~140	methyl difluoroacetate~COC(=O)C(F)F~~86
C3F2H6	2,2-difluoropropane~CC(C)(F)F~-105~0	1,3-difluoropropane~FCCCF	1,2-difluoropropane~CC(F)CF
C3F2H6O	1,3-difluoro-2-propanol~OC(CF)CF~~127
C3F3H	3,3,3-trifluoroprop-1-yne~C#CC(F)(F)F~~-48
C3F3H2N3O	5-(trifluoromethyl)-1,3,4-oxadiazol-2-amine~NC1=NN=C(C(F)(F)F)O1
C3F3H2N3S	5-(trifluoromethyl)-1,3,4-thiadiazol-2-amine~NC1=NN=C(C(F)(F)F)S1~235
C3F3H3	3,3,3-trifluoropropene~C=CC(F)(F)F~~-25
C3F3H3N2O2	trifluoroacetylurea~NC(=O)NC(=O)C(F)(F)F
C3F3H3O	1,1,1-trifluoroacetone~CC(=O)C(F)(F)F~~22	1,1,1-trifluoro-2,3-epoxypropane~FC(F)(F)C1CO1~~39	3,3,3-trifluoropropanal~O=CCC(F)(F)F~~56
C3F3H3O2	methyl trifluoroacetate~COC(=O)C(F)(F)F~-78~43	3,3,3-trifluoropropionic acid~O=C(O)CC(F)(F)F~9~146	2,2,2-trifluoroethyl formate~O=COCC(F)(F)F
C3F3H3O4	trifluoromethyl peroxyacetate~O=C(COO)OC(F)(F)F
C3F3H3OS	methyl 2,2,2-trifluoroethanethioate~CSC(=O)C(F)(F)F
C3F3H4NO	N-methyltrifluoroacetamide~CNC(=O)C(F)(F)F~50~156
C3F3H4NO2	2,2,2-trifluoro-N-(hydroxymethyl)acetamide~O=C(NCO)C(F)(F)F~99
C3F3H5	1,1,1-trifluoropropane~CCC(F)(F)F~-148~-13	1,1,3-trifluoropropane~FCCC(F)F~~45	1,2,2-trifluoropropane~CC(F)(F)CF~~19	1,2,3-trifluoropropane~FCC(F)CF
C3F3H5N2O	nitrosomethyl-2-trifluoroethylamine~CN(CC(F)(F)F)N=O
C3F3H5O	1,1,1-trifluoro-2-propanol~CC(O)C(F)(F)F~-52~76	3,3,3-trifluoro-1-propanol~OCCC(F)(F)F	2,2,2-trifluoroethyl methyl ether~COCC(F)(F)F~~32
C3F3H5O2	trifluoroacetaldehyde methyl hemiacetal~COC(O)C(F)(F)F~~96
C3F3H6N	3,3,3-trifluoropropylamine~NCCC(F)(F)F~~67	N-methyl-N-(2,2,2-trifluoroethyl)amine~CNCC(F)(F)F	1,1,1-trifluorotrimethylamine~CN(C)C(F)(F)F
C3F3H6P	dimethyl(trifluoromethyl)phosphane~CP(C)C(F)(F)F
C3F3N3	cyanuric fluoride~FC1=NC(F)=NC(F)=N1~-38~73
C3F3NO2	trifluoro-acetyl isocyanate~O=C=NC(=O)C(F)(F)F
C3F4	perfluoroallene~FC(F)=C=C(F)F
C3F4H2	1,3,3,3-tetrafluoro-1-propene~FC=CC(F)(F)F~~-19	2,3,3,3-tetrafluoropropene~C=C(F)C(F)(F)F~~-29	1,1,2,2-tetrafluorocyclopropane~FC1(F)CC1(F)F
C3F4H2O	1,1,3,3-tetrafluoroacetone~O=C(C(F)F)C(F)F~~58
C3F4H2O2	flupropanate~O=C(O)C(F)(F)C(F)F~~134
C3F4H4	1,1,2,2-tetrafluoropropane~CC(F)(F)C(F)F~~-1	1,2,2,3-tetrafluoropropane~FCC(F)(F)CF~~27	1,1,1,3-tetrafluoropropane~FCCC(F)(F)F~~29	1,1,3,3-tetrafluoropropane~FC(F)CC(F)F	1,1,1,2-tetrafluoropropane~CC(F)C(F)(F)F
C3F4H4O	1-methoxy-1,1,2,2-tetrafluoroethane~COC(F)(F)C(F)F~-107~36	2,2,3,3-tetrafluoro-1-propanol~OCC(F)(F)C(F)F~-15~106
C3F4H6N2	1,2-difluoroaminopropane~CC(CN(F)F)N(F)F~~83	N,N,N',N'-tetrafluoropropane-2,2-diamine~CC(C)(N(F)F)N(F)F	N,N,N',N'-tetrafluoropropane-1,3-diamine~FN(F)CCCN(F)F
C3F4HN	2,3,3,3-tetrafluoropropanenitrile~N#CC(F)C(F)(F)F
C3F4O	2,3,3-trifluoroacryloyl fluoride~O=C(F)C(F)=C(F)F~~26
C3F5H	1,1,3,3,3-pentafluoroprop-1-ene~FC(F)=CC(F)(F)F~~-21
C3F5H2NO	pentafluoropropionamide~NC(=O)C(F)(F)C(F)(F)F~96
C3F5H3	1,1,1,3,3-pentafluoropropane~FC(F)CC(F)(F)F~~15	1,1,1,2,2-pentafluoropropane~CC(F)(F)C(F)(F)F~~-18	1,1,2,2,3-pentafluoropropane~FCC(F)(F)C(F)F~-82~25	1,1,1,2,3-pentafluoropropane~FCC(F)C(F)(F)F~~0	1,1,2,3,3-pentafluoropropane~FC(F)C(F)C(F)F
C3F5H3O	2,2,2-trifluoroethyl difluoromethyl ether~FC(F)OCC(F)(F)F~~29	2,2,3,3,3-pentafluoro-1-propanol~OCC(F)(F)C(F)(F)F~~82	1,1,1,2,2-pentafluoro-2-methoxyethane~COC(F)(F)C(F)(F)F~~6
C3F5H4N	2,2,3,3,3-pentafluoropropylamine~NCC(F)(F)C(F)(F)F~~49
C3F5HO	2,2,3,3,3-pentafluoropropanal~O=CC(F)(F)C(F)(F)F~~2	pentafluoroacetone~O=C(C(F)F)C(F)(F)F~4
C3F5HO2	pentafluoropropionic acid~O=C(O)C(F)(F)C(F)(F)F~~96
C3F5N	pentafluoropropionitrile~N#CC(F)(F)C(F)(F)F~~-35
C3F6	hexafluoropropylene~FC(F)=C(F)C(F)(F)F~-156~-30	hexafluorocyclopropane~FC1(F)C(F)(F)C1(F)F~~-29
C3F6H2	1,1,1,3,3,3-hexafluoropropane~FC(F)(F)CC(F)(F)F~-94~-1	1,1,1,2,3,3-hexafluoropropane~FC(F)C(F)C(F)(F)F~~6	1,1,1,2,2,3-hexafluoropropane~FCC(F)(F)C(F)(F)F~~-1
C3F6H2O	1,1,1,3,3,3-hexafluoro-2-propanol~OC(C(F)(F)F)C(F)(F)F~-2~59	desflurane~FC(F)OC(F)C(F)(F)F~~23
C3F6H3N	tris(difluoromethyl)amine~FC(F)N(C(F)F)C(F)F
C3F6H3P	methyl-bis(trifluoromethyl)phosphane~CP(C(F)(F)F)C(F)(F)F~-105~38
C3F6HN	1,1,1,3,3,3-hexafluoropropan-2-imine~N=C(C(F)(F)F)C(F)(F)F~~18
C3F6O	hexafluoroacetone~O=C(C(F)(F)F)C(F)(F)F~-125~-27	hexafluoropropylene oxide~FC(F)(F)C1(F)OC1(F)F~~-27	trifluoromethyl trifluorovinyl ether~FC(F)=C(F)OC(F)(F)F~~-22	pentafluoropropanoyl fluoride~O=C(F)C(F)(F)C(F)(F)F~~-2	hexafluorooxetane~FC1(F)OC(F)(F)C1(F)F~-117~-29
C3F7H	1,1,1,2,3,3,3-heptafluoropropane~FC(C(F)(F)F)C(F)(F)F~-127~-16	1,1,1,2,2,3,3-heptafluoropropane~FC(F)C(F)(F)C(F)(F)F~~-17
C3FH2N	1-fluoropropenenitrile~N#CC=CF~~36
C3FH3	3-fluoroprop-1-yne~C#CCF
C3FH3N2	4-fluoro-1H-pyrazole~FC1=CNN=C1
C3FH5	allyl fluoride~C=CCF~~-7	2-fluoropropene~C=C(C)F~~-24	1-fluoro-1-propene~CC=CF~~-15
C3FH5O	epifluorohydrin~FCC1CO1~~86	fluoroacetone~CC(=O)CF~~77	2-fluoro-2-propen-1-ol~C=C(F)CO	propanoyl fluoride~CCC(=O)F~~44
C3FH5O2	3-fluoropropanoic acid~O=C(O)CCF
C3FH6N3O2	2-fluoroethyl-nitrosourea~NC(=O)N(CCF)N=O
C3FH7	1-fluoropropane~CCCF~-159~-3	2-fluoropropane~CC(C)F~133
C3FH7N2O	1-(2-fluoroethyl)urea~NC(=O)NCCF
C3FH7O	3-fluoropropan-1-ol~OCCCF~~128	2-fluoroethyl methyl ether~COCCF~66
C3FH7O2	3-fluoropropane-1,2-diol~OCC(O)CF
C3FH8N	3-fluoropropan-1-amine~NCCCF
C3FH9Si	trimethylsilyl fluoride~C[Si](C)(C)F~-74~16
C3FN	3-fluoroprop-2-ynenitrile~N#CC#CF
C3H10N2	1,3-diaminopropane~NCCCN~-11~139	propylenediamine~CC(N)CN~-17~117	N-methylethylenediamine~CNCCN~~116	1-isopropylhydrazine~CC(C)NN~~107	propylhydrazine~CCCNN	trimethylhydrazine~CNN(C)C
C3H10N2O	1,3-diamino-2-propanol~NCC(O)CN~43
C3H10O3Si	trimethoxysilane~CO[SiH](OC)OC~-115~86
C3H10OSi	trimethylsilanol~C[Si](C)(C)O~-4~100
C3H10Si	trimethylsilane~C[SiH](C)C~-136~7	propan-2-ylsilane~CC(C)[SiH3]
C3H11N3	propane-1,2,3-triamine~NCC(N)CN~~190
C3H11NO3Si	(3-aminopropyl)silanetriol~NCCC[Si](O)(O)O
C3H11NOSi	o-(trimethylsilyl)hydroxylamine~C[Si](C)(C)ON~~98
C3H11NSi	1,1,1-trimethyl- silanamine~C[Si](C)(C)N
C3H12O4Si2	trimethylsilyl trihydrogen orthosilicate~C[Si](C)(C)O[Si](O)(O)O
C3H2N2	malononitrile~N#CCC#N~32~219
C3H2N2O2	methylene diisocyanate~O=C=NCN=C=O
C3H2N2O3	parabanic acid~O=C1NC(=O)C(=O)N1~247
C3H2N2O4	1,2-diazirine-3,3-dicarboxylic acid~O=C(O)C1(C(=O)O)N=N1
C3H2N2S2	methylene dithiocyanate~N#CSCSC#N~102
C3H2O	propiolaldehyde~C#CC=O~122	propadienal~C=C=C=O	2-cyclopropen-1-one~O=C1C=C1~-28
C3H2O2	propiolic acid~C#CC(=O)O~9~57
C3H2O2S	1,3-dioxole-2-thione~S=C1OC=CO1
C3H2O3	vinylene carbonate~O=C1OC=CO1~22~178
C3H2OS2	1,3-dithiol-2-one~O=C1SC=CS1
C3H2S3	3H-1,2-dithiole-3-thione~S=C1C=CSS1~82	1,3-dithiole-2-thione~S=C1SC=CS1~50
C3H3N	acrylonitrile~C=CC#N~-84~77
C3H3N3	1,3,5-triazine~C1=NC=NC=N1~80~113	1,2,3-triazine~C1=CN=NN=C1~66	1,2,4-triazine~C1=CN=NC=N1~16~157
C3H3N3O2	6-azauracil~O=C1C=NNC(=O)N1~277	5-azauracil~O=C1N=CNC(=O)N1~292	2H-1,2,3-triazole-4-carboxylic acid~O=C(O)C1=NNN=C1~213
C3H3N3O3	cyanuric acid~O=C1NC(=O)NC(=O)N1~330	1-nitrosohydantoin~O=NN1CC(=O)NC1=O	1,3,5-trioxane-2,4,6-triimine~N=C1OC(=N)OC(=N)O1
C3H3N3S3	trithiocyanuric acid~S=C1NC(=S)NC(=S)N1~300
C3H3NO	propiolamide~C#CC(N)=O~62	pyruvonitrile~CC(=O)C#N~~92	isocyanatoethene~C=CN=C=O	isoxazole~C1=CON=C1~118	oxazole~C1=COC=N1~240
C3H3NO2	cyanoacetic acid~N#CCC(=O)O~66	methyl cyanoformate~COC(=O)C#N~186	cyanomethyl formate~N#CCOC=O
C3H3NO2S	2,4-thiazolidinedione~O=C1CSC(=O)N1~128	methoxycarbonyl isothiocyanate~COC(=O)N=C=S
C3H3NO3	methyl isocyanatoformate~COC(=O)N=C=O
C3H3NOS	acetyl isothiocyanate~CC(=O)N=C=S~~132
C3H3NOS2	rhodanine~O=C1CSC(=S)N1~170
C3H3NS	thiazole~C1=CSC=N1~-34~118	isothiazole~C1=CSN=C1~176	1-isothiocyanatoethylene~C=CN=C=S
C3H3NS2	2-mercaptothiazole~S=C1NC=CS1
C3H4	allene~C=C=C~-136~-32	Propyne~C#CC~-103~-23	cyclopropene~C1=CC1~-5
C3H4N2	imidazole~C1=CNC=N1~90~257	methyleneaminoacetonitrile~C=NCC#N~129	pyrazole~C1=CNN=C1~60~187	2-aziridinecarbonitrile~N#CC1CN1
C3H4N2O	2-cyanoacetamide~N#CCC(N)=O~114	3-aminoisoxazole~NC1=NOC=C1~149	cyanomethylformamide~N#CCNC=O
C3H4N2O2	hydantoin~O=C1CNC(=O)N1~220	methyl cyanocarbamate~COC(=O)NC#N
C3H4N2O3	1,3-bis(hydroxyimino)propan-2-one~O=C(C=NO)C=NO~133
C3H4N2OS	pseudothiohydantoin~NC1=NC(=O)CS1	2-thiohydantoin~O=C1CNC(=S)N1~227
C3H4N2OS2	N-aminorhodanine~NN1C(=O)CSC1=S~102
C3H4N2S	2-aminothiazole~NC1=NC=CS1~93	2-mercaptoimidazole~S=C1NC=CN1~226	2-cyanothioacetamide~N#CCC(N)=S~122	1-cyano-N-methyl-methanethioamide~CNC(=S)C#N~38
C3H4N2S2	2-mercapto-5-methyl-1,3,4-thiadiazole~CC1=NNC(=S)S1~174
C3H4N2S3	5-methylthio-1,3,4-thiadiazole-2-thiol~CSC1=NNC(=S)S1~135	3-methylmercapto-5-mercapto-1,2,4-thiadiazole~CSC1=NC(=S)SN1
C3H4N4	1,2,4-triazin-3-amine~NC1=NC=CN=N1~172	1,3,5-triazin-2-amine~NC1=NC=NC=N1~224
C3H4N4O	5-azacytosine~NC1=NC=NC(=O)N1~178	1-acetyl-1H-tetrazole~CC(=O)N1C=NN=N1
C3H4N4O2	ammelide~NC1=NC(=O)NC(=O)N1	3-amino-1,2,4-triazole-5-carboxylic acid~NC1=NNC(C(=O)O)=N1~178	1H-tetrazole-1-acetic acid~O=C(O)CN1C=NN=N1~129
C3H4N4S2	dithioammelide~NC1=NC(=S)NC(=S)N1
C3H4O	acrolein~C=CC=O~-88~52	propargyl alcohol~C#CCO~-52~113	methylketene~CC=C=O~-80~-23	methoxyacetylene~C#COC~~24	methyleneoxirane~C=C1CO1	cyclopropanone~O=C1CC1~164
C3H4O2	acrylic acid~C=CC(=O)O~14~142	2-oxetanone~O=C1CCO1~-33~161	methylglyoxal~CC(=O)C=O~~72	glycidaldehyde~O=CC1CO1~-62~112	malondialdehyde~O=CCC=O~73	3-oxetanone~O=C1COC1~~106	vinyl formate~C=COC=O~-78~42
C3H4O2S	1,3-oxathiolan-2-one~O=C1OCCS1	1,3-dioxolane-2-thione~S=C1OCCO1~56
C3H4O3	pyruvic acid~CC(=O)C(=O)O~14~54	ethylene carbonate~O=C1OCCO1~36~246	methyl glyoxylate~COC(=O)C=O~50	2-hydroxypropanedial~O=CC(O)C=O~149
C3H4O4	hydroxypyruvic acid~O=C(O)C(=O)CO~202	malonic acid~O=C(O)CC(=O)O~135
C3H4O5	tartronic acid~O=C(O)C(O)C(=O)O~157
C3H4OS2	1,3-dithiolan-2-one~O=C1SCCS1
C3H4S	methylthioacetylene~C#CSC	thioacrolein~C=CC=S	2-propyne-1-thiol~C#CCS
C3H4S3	1,3-dithiolane-2-thione~S=C1SCCS1~35~307
C3H5N	propanenitrile~CCC#N~-93~97	prop-2-en-1-imine~C=CC=N	propargylamine~C#CCN~~84	N-ethenylmethanimine~C=CN=C	1-azetine~C1=NCC1	cyclopropanimine~N=C1CC1
C3H5N3	3-aminopyrazole~NC1=CC=NN1~37	4-aminopyrazole~NC1=CNN=C1~81	1-methyl-1,2,3-triazole~CN1C=CN=N1	1-methyl-1,2,4-triazole~CN1C=NC=N1	4-methyl-4H-1,2,4-triazole~CN1C=NN=C1	2-methyl-1,2,3-triazole~CN1N=CC=N1
C3H5N3O	cyanoacetohydrazide~N#CCC(=O)NN~114	3-amino-5-hydroxypyrazole~NC1=CC(=O)NN1~214	ethyl(nitroso)cyanamide~CCN(C#N)N=O	N-(cyanomethyl)-N-methyl-nitrous amide~CN(CC#N)N=O	5-methyl-1H-1,2,4-triazol-3-ol~CC1=NC(=O)NN1~243
C3H5N3O2	ethylenenitrosourea~O=NN1CCNC1=O	5-methoxy-1,2-dihydro-1,2,4-triazol-3-one~COC1=NC(=O)NN1~214
C3H5N3O3	2-(aminocarbonylhydrazinylidene)ethanoic acid~NC(=O)NN=CC(=O)O~258
C3H5N3O4	carboxymethylnitrosourea~NC(=O)N(CC(=O)O)N=O
C3H5N3OS	3-(methylthio)-1,2,4-oxadiazol-5-amine~CSC1=NOC(N)=N1	N-nitrosoethylenethiourea~O=NN1CCNC1=S
C3H5N3S	5-methyl-1,3,4-thiadiazol-2-amine~CC1=NN=C(N)S1~235	4-methyl-1H-1,2,4-triazole-5-thione~CN1C=NNC1=S~164
C3H5N3S2	3-(methylthio)-1,2,4-thiadiazol-5-amine~CSC1=NSC(N)=N1~142	5-(methylthio)-1,3,4-thiadiazol-2-amine~CSC1=NN=C(N)S1~178	5-(methylamino)-1,3,4-thiadiazole-2-thiol~CNC1=NNC(=S)S1~192
C3H5N5O	ammeline~NC1=NC(=O)N=C(N)N1	N-(2H-1,2,3,4-tetrazol-5-yl)ethanamide~CC(=O)NC1=NNN=N1~263
C3H5N5S	thioammeline~NC1=NC(=S)N=C(N)N1
C3H5NO	acrylamide~C=CC(N)=O~85~193	3-hydroxypropionitrile~N#CCCO~-46~218	lactonitrile~CC(O)C#N~-40~184	ethyl isocyanate~CCN=C=O~204	2-azetidinone~O=C1CCN1~74	N-vinylformamide~C=CNC=O~16	methoxyacetonitrile~COCC#N~97~121	N-prop-2-enylidenehydroxylamine~C=CC=NO	ethyl cyanate~CCOC#N~162
C3H5NO2	2-oxazolidinone~O=C1NCCO1~88	vinyl carbamate~C=COC(N)=O	glycidamide~NC(=O)C1CO1~34	2-oxopropanal oxime~CC(=O)C=NO	methoxymethyl isocyanate~COCN=C=O~~88	pyruvamide~CC(=O)C(N)=O
C3H5NO3	formylglycine~O=C(O)CN=CO~91	(methylamino)(oxo)acetic acid~CNC(=O)C(=O)O
C3H5NO4	hadacidin~O=CN(O)CC(=O)O~120
C3H5NOS	2-oxazolidinethione~S=C1NCCO1	2-thiazolidinone~O=C1NCCS1~54	methoxymethyl isothiocyanate~COCN=C=S
C3H5NS	ethyl thiocyanate~CCSC#N~-85~144	3-mercaptopropiononitrile~N#CCCS~~45	ethyl isothiocyanate~CCN=C=S~-6~140	(methylthio)acetonitrile~CSCC#N
C3H5NS2	2-mercaptothiazoline~S=C1NCCS1~107
C3H5O6P	phosphoenolpyruvate~C=C(OP(=O)(O)O)C(=O)O
C3H5P	prop-1-ynylphosphane~CC#CP	propa-1,2-dienylphosphane~C=C=CP
C3H6	Propene~C=CC~-185~-48	Cyclopropane~C1CC1~-128~-31
C3H6N2	3-aminopropionitrile~N#CCCN~~185	2-aminopropanenitrile~CC(N)C#N	methylaminoacetonitrile~CNCC#N	dimethylcyanamide~CN(C)C#N~-41~162	2-imidazoline~C1=NCCN1~54	2-pyrazoline~C1=NNCC1~164
C3H6N2O	2-imidazolidone~O=C1NCCN1~132	methylvinylnitrosamine~C=CN(C)N=O~~47	nitrosoazetidine~O=NN1CCC1~~56
C3H6N2O2	cycloserine~NC1CONC1=O~156	malonamide~NC(=O)CC(N)=O~170	acetylurea~CC(=O)NC(N)=O~218	methylenediformamide~O=CNCNC=O~142	3-nitroso-1,3-oxazolidine~O=NN1CCOC1	N-methyl-N-nitrosoacetamide~CC(=O)N(C)N=O~-8~116	N-(1-nitrosoprop-1-en-2-yl)hydroxylamine~CC(=CN=O)NO
C3H6N2O3	hydantoic acid~NC(=O)NCC(=O)O~180	N-nitrososarcosine~CN(CC(=O)O)N=O~66
C3H6N2OS	acetylthiourea~CC(=O)NC(N)=S~165	N-nitrosothiazolidine~O=NN1CCSC1
C3H6N2S	2-imidazolidinethione~S=C1NCCN1~203~347	2-aminothiazoline~NC1=NCCS1~85	ethenylthiourea~C=CNC(N)=S
C3H6N4	1,5-dimethyltetrazole~CC1=NN=NN1C~70	2,5-dimethyl-2H-tetraazole~CC1=NN(C)N=N1	5-ethyl-1H-1,2,3,4-tetrazole~CCC1=NNN=N1
C3H6N4O	(5-amino-1H-1,2,4-triazol-3-yl)methanol~NC1=NNC(CO)=N1	1-cyano-2-(hydroxymethyl)guanidine~N#CNC(N)=NCO~120	2,2-dihydro-1,3-dimethyl-1H-tetrazol-2-one~CN1N=NN(C)C1=O
C3H6N4O3	triuret~NC(=O)NC(=O)NC(N)=O~227	methylnitrosobiuret~CN(N=O)C(=O)NC(N)=O~145
C3H6N4S	5-ethylthio-1H-tetrazole~CCSC1=NNN=N1~76	3-amino-5-methylthio-1H-1,2,4-triazole~CSC1=NNC(N)=N1~135
C3H6N6	melamine~NC1=NC(N)=NC(N)=N1~343	1-cyanobiguanide~N#CN=C(N)N=C(N)N
C3H6O	methoxyethene~C=COC~-122~6	allyl alcohol~C=CCO~-129~97	Acetone~CC(C)=O~-95~56	propylene oxide~CC1CO1~-112~34	Propanal~CCC=O~-80~48	oxetane~C1COC1~-97~48	propen-2-ol~C=C(C)O	prop-1-en-1-ol~CC=CO	cyclopropanol~OC1CC1~180
C3H6O2	Propionic acid~CCC(=O)O~-20~142	glycidol~OCC1CO1~-45~160	ethyl formate~CCOC=O~-80~54	methyl acetate~COC(C)=O~-98~57	hydroxyacetone~CC(=O)CO~-17~146	lactaldehyde~CC(O)C=O~98	1,3-dioxolane~C1COCO1~-97~75	3-hydroxypropanal~O=CCCO	methoxyacetaldehyde~COCC=O~~92	1,2-dioxolane~C1COOC1
C3H6O2S	3-mercaptopropionic acid~O=C(O)CCS~16	methyl mercaptoacetate~COC(=O)CS~-3~148	thiolactic acid~CC(S)C(=O)O~12	(methylthio)acetic acid~CSCC(=O)O~13	o,o-dimethyl monothiocarbonate~COC(=S)OC
C3H6O3	Lactic acid~CC(O)C(=O)O~53	1,3,5-trioxane~C1OCOCO1~60~116	glyceraldehyde~O=CC(O)CO~145	dimethyl carbonate~COC(=O)OC~-1~90	dihydroxyacetone~O=C(CO)CO~74	3-hydroxypropionic acid~O=C(O)CCO~~180	methyl glycolate~COC(=O)CO~148~149	propaneperoxoic acid~CCC(=O)OO~-14	glycol monoformate~O=COCCO~~180	methoxyacetic acid~COCC(=O)O~8~204	1,1-dihydroxyacetone~CC(=O)C(O)O	methoxymethyl formate~COCOC=O
C3H6O4	glyceric acid~O=C(O)C(O)CO
C3H6O4S	trimethylene sulfate~O=S1(=O)OCCCO1~63
C3H6OS	methyl thioacetate~CSC(C)=O~~98	mercaptoacetone~CC(=O)CS~45	1,3-oxathiolane~C1CSCO1	ethyl thioformate~CCSC=O	o-methyl ethanethioate~COC(C)=S~~88	1,2-oxathiolane~C1COSC1	thietan-2-ol~OC1CCS1
C3H6OS2	xanthate~CCOC(=S)S~-53~25	o,S-dimethyl carbonodithioate~COC(=S)SC~~168
C3H6S	propylene sulfide~CC1CS1~-91~72	(methylthio)ethene~C=CSC~~69	allyl mercaptan~C=CCS~176	thietane~C1CSC1~-73~95	prop-1-ene-1-thiol~CC=CS
C3H6S2	1,3-dithiolane~C1CSCS1~-50~175	1,2-dithiolane~C1CSSC1~77
C3H6S3	1,3,5-trithiane~C1SCSCS1~215	dimethyl trithiocarbonate~CSC(=S)SC~220
C3H6S4	1,2,4,6-tetrathiepane~C1SCSSCS1~82
C3H7N	allylamine~C=CCN~-88~54	2-methylaziridine~CC1CN1~-65~67	azetidine~C1CNC1~-70~58	cyclopropylamine~NC1CC1~-35~49	1-methylaziridine~CN1CC1~~28	1-methylethenylamine~C=C(C)N	N-methylethanimine~CC=NC	N-methylethenamine~C=CNC	2-propanimine~CC(C)=N~~58	1-propen-1-amine~CC=CN
C3H7N3	2-cyanoethylhydrazine~N#CCCNN
C3H7N3O2	glycocyamine~NC(N)=NCC(=O)O~282	N-ethyl-N-nitrosourea~CCN(N=O)C(N)=O~104	nitrosodimethylurea~CNC(=O)N(C)N=O
C3H7N3O3	1-(2-hydroxyethyl)-1-nitrosourea~NC(=O)N(CCO)N=O
C3H7N3O4	alanosine~NC(CN(O)N=O)C(=O)O~186
C3H7N3OS	acetamidothiourea~CC(=O)NNC(N)=S~157
C3H7N5	1-methyl-5-methylaminotetrazole~CNC1=NN=NN1C	1-ethyl-1H-tetrazol-5-amine~CCN1N=NN=C1N	N,N-dimethyl-2H-1,2,3,4-tetrazol-5-amine~CN(C)C1=NNN=N1~245
C3H7NO	N,N-dimethylformamide~CN(C)C=O~-60~153	N-methylacetamide~CNC(C)=O~31~208	acetone oxime~CC(C)=NO~61~133	propionamide~CCC(N)=O~80~213	N-ethylformamide~CCNC=O~~198	isoxazolidine~C1CNOC1	n-propylidenehydroxylamine~CCC=NO~40~132
C3H7NO2	Alanine~CC(N)C(=O)O~300	sarcosine~CNCC(=O)O~212	urethane~CCOC(N)=O~48~185	lactamide~CC(O)C(N)=O~43	methyl glycinate~COC(=O)CN~196	isopropyl nitrite~CC(C)ON=O~~34	propyl nitrite~CCCON=O~~44	N-(hydroxymethyl)acetamide~CC(=O)NCO~56	N-hydroxy-N-methylacetamide~CC(=O)N(C)O	N-(2-hydroxyethyl)formamide~O=CNCCO	methyl methylcarbamate~CNC(=O)OC~174	N-methoxyacetamide~CONC(C)=O~92	dimethoxymethanimine~COC(=N)OC	2-methoxyacetamide~COCC(N)=O
C3H7NO2S	cysteine~NC(CS)C(=O)O~240
C3H7NO3	serine~NC(CO)C(=O)O~228	N-hydroxyurethane~CCOC(=O)NO	2-hydroxyethyl carbamate~NC(=O)OCCO~43	isoserine~NCC(O)C(=O)O~245	methyl(hydroxymethyl)carbamate~COC(=O)NCO~62	2-(hydroxymethylamino)ethanoic acid~O=C(O)CNCO
C3H7NOS	o-ethyl thiocarbamate~CCOC(N)=S~41	N-(methyl)mercaptoacetamide~CSNC(C)=O~58	3-mercaptopropionamide~NC(=O)CCS~95	(methylthio)acetaldoxime~CSCC=NO	ethyl carbamothioate~CCSC(N)=O
C3H7NS	N,N-dimethylthioformamide~CN(C)C=S~~97	thiazolidine~C1CSCN1~~164
C3H7NS2	dimethyldithiocarbamic acid~CN(C)C(=S)S	ethylcarbamodithioic acid~CCNC(=S)S~73
C3H7O3P	methoxyphosphorane~COP1OCCO1
C3H7O6P	dihydroxyacetone phosphate~O=C(CO)COP(=O)(O)O
C3H7P	prop-1-en-2-ylphosphane~C=C(C)P~~29
C3H8	propane~CCC~-188~-42
C3H8N2	dimethylmethylenehydrazine~C=NN(C)C~-103~72	pyrazolidine~C1CNNC1~11~138	acetaldehyde methylhydrazone~CC=NNC~58	3,3-dimethyldiaziridine~CC1(C)NN1	1,2-dimethyldiaziridine~CN1CN1C	1-azetidinamine~NN1CCC1
C3H8N2O	ethylmethylnitrosamine~CCN(C)N=O~~163	1,3-dimethylurea~CNC(=O)NC~106~269	1,1-dimethylurea~CN(C)C(N)=O~181	ethylurea~CCNC(N)=O~94	N-ethyl-N-formylhydrazine~CCN(N)C=O	1-acetyl-1-methylhydrazine~CC(=O)N(C)N~18	N'-methylacetohydrazide~CNNC(C)=O
C3H8N2O2	ethyl carbazate~CCOC(=O)NN~46	2,3-diaminopropanoic acid~NCC(N)C(=O)O~110	2-hydroxyethylurea~NC(=O)NCCO~94	methoxymethyl-methylnitrosamine~COCN(C)N=O	N-nitrosomethylethanolamine~CN(CCO)N=O	(2-aminoethyl)carbamic acid~NCCNC(=O)O
C3H8N2O2S	dimethylolthiourea~OCNC(=S)NCO~92
C3H8N2O3	dimethylolurea~O=C(NCO)NCO~138	bis(hydroxymethyl)urea~NC(=O)N(CO)CO
C3H8N2OS	1-(methoxymethyl)thiourea~COCNC(N)=S~142
C3H8N2S	1,3-dimethylthiourea~CNC(=S)NC~64	N-ethylthiourea~CCNC(N)=S~112~132	N,N-dimethylthiourea~CN(C)C(N)=S~162
C3H8N2S2	methyl 2-methyldithiocarbazate~CSC(=S)N(C)N~94
C3H8N4O2	propanedihydrazide~NNC(=O)CC(=O)NN~154
C3H8O	Isopropyl alcohol~CC(C)O~-88~82	Propanol~CCCO~-124~97	methoxyethane~CCOC~-113~6
C3H8O2	2-methoxyethanol~COCCO~-85~124	Propylene glycol~CC(O)CO~-60~187	dimethoxymethane~COCOC~-105~42	1,3-propanediol~OCCCO~-28~215	isopropyl hydroperoxide~CC(C)OO	ethoxymethanol~CCOCO	propylhydroperoxide~CCCOO
C3H8O2S	3-mercapto-1,2-propanediol~OCC(O)CS
C3H8O3	Glycerol~OCC(O)CO~18~289
C3H8O3S	ethyl methyl sulfite~CCOS(=O)OC~~141
C3H8O4S	isopropyl hydrogen sulfate~CC(C)OS(=O)(=O)O~245	ethyl methyl sulfate~CCOS(=O)(=O)OC
C3H8OS	2-(methylthio)ethanol~CSCCO~~170	3-mercapto-1-propanol~OCCCS	1-mercapto-2-propanol~CC(O)CS
C3H8OS2	dimercaprol~OCC(S)CS~77~140	1,3-dimercaptopropan-2-ol~OC(CS)CS
C3H8S	ethyl methyl sulfide~CCSC~-106~67	1-propanethiol~CCCS~-113~68	2-propanethiol~CC(C)S~-130~53
C3H8S2	bis(methylthio)methane~CSCSC~148	1,2-propanedithiol~CC(S)CS~~164	1,3-propanedithiol~SCCCS~-79~173	methyl ethyl disulfide~CCSSC~-106~67
C3H8S3	2,3,5-trithiahexane~CSCSSC
C3H8Si	prop-2-enylsilane~C=CC[SiH3]
C3H9N	isopropylamine~CC(C)N~-95~32	propylamine~CCCN~-85~47	Trimethylamine~CN(C)C~-117~3	N-ethylmethylamine~CCNC~192
C3H9N3	1,1-dimethylguanidine~CN(C)C(=N)N	1,3,5-triazinane~C1NCNCN1
C3H9N3O	N-nitrosotrimethylhydrazine~CN(C)N(C)N=O
C3H9N3OS	cysteine hydrazide~NNC(=O)C(N)CS
C3H9N3S	aminoethylisothiuronium~N=C(N)SCCN~193	4-ethyl-3-thiosemicarbazide~CCNC(=S)NN~84	4,4-dimethyl-3-thiosemicarbazide~CN(C)C(=S)NN~145
C3H9NO	N-methylethanolamine~CNCCO~-4~159	1-amino-2-propanol~CC(O)CN~2~159	alaninol~CC(N)CO~96~174	3-aminopropanol~NCCCO~12~185	2-methoxyethylamine~COCCN~119	dimethylaminomethanol~CN(C)CO	trimethylhydroxylamine~CON(C)C
C3H9NO2	3-amino-1,2-propanediol~NCC(O)CO~56	2-amino-1,3-propanediol~NC(CO)CO~128
C3H9NO4S	1-amino-2-propyl sulfate~CC(CN)OS(=O)(=O)O~237
C3H9O3P	trimethyl phosphite~COP(OC)OC~-78~110	tris(hydroxymethyl)phosphine~OCP(CO)CO~52
C3H9O4P	monoisopropyl phosphate~CC(C)OP(=O)(O)O	trimethyl phosphate~COP(=O)(OC)OC~-46~197	propyl phosphate~CCCOP(=O)(O)O
C3H9O5P	2-hydroxyethyl methyl hydrogen phosphate~COP(=O)(O)OCCO
C3H9O6P	3-glycerophosphate~O=P(O)(O)OCC(O)CO~-25
C3H9P	trimethylphosphine~CP(C)C~-85~43
C3H9PS	dimethyl methylthiophosphine~CSP(C)C
C3H9PS3	trimethyl phosphorotrithioate~CSP(SC)SC~-69
C3HN	cyanoacetylene~C#CC#N~5~61
C3HNO	cyanoketene~N#CC=C=O
C3N2O	mesoxalonitrile~N#CC(=O)C#N~-36~66
C3N2OS2	carbonyl diisothiocyanate~O=C(N=C=S)N=C=S
C3N3P	tricyanophosphine~N#CP(C#N)C#N
C3O2	carbon suboxide~O=C=C=C=O~-112~7
C3OS	3-thioxo-1,2-propadien-1-one~O=C=C=C=S
C3S2	propa-1,2-diene-1,3-dithione~S=C=C=C=S~-1
C4Cl2F3H5	2,3-dichloro-1,1,1-trifluoro-2-methylpropane~CC(Cl)(CCl)C(F)(F)F
C4Cl2F3H7Si	(3,3,3-trifluoropropyl)methyldichlorosilane~C[Si](Cl)(Cl)CCC(F)(F)F~~122
C4Cl2F4	1,2-dichlorotetrafluorocyclobutene-1~FC1(F)C(Cl)=C(Cl)C1(F)F~~67
C4Cl2FHN2	2,4-dichloro-5-fluoropyrimidine~FC1=C(Cl)N=C(Cl)N=C1~38
C4Cl2H10NP	dichloro(diethylamino)phosphine~CCN(CC)P(Cl)Cl
C4Cl2H10O2Si	dichloro(diethoxy)silane~CCO[Si](Cl)(Cl)OCC
C4Cl2H10OSi	methoxyethylmethyldichlorosilane~COCC[Si](C)(Cl)Cl
C4Cl2H10Si	dichlorodiethylsilane~CC[Si](Cl)(Cl)CC~-96~130	isopropylmethyldichlorosilane~CC(C)[Si](C)(Cl)Cl	methylpropyldichlorosilane~CCC[Si](C)(Cl)Cl~~125	bis(chloromethyl)dimethylsilane~C[Si](C)(CCl)CCl~~164	(dichloromethyl)trimethylsilane~C[Si](C)(C)C(Cl)Cl~40~134
C4Cl2H12OSi2	1,3-dichloro-1,1,3,3-tetramethyldisiloxane~C[Si](C)(Cl)O[Si](C)(C)Cl~-37~138
C4Cl2H12Si2	1,2-dichlorotetramethyldisilane~C[Si](C)(Cl)[Si](C)(C)Cl~~148	dichlorotetramethyldisilane~C[Si](C)(C)[Si](C)(Cl)Cl
C4Cl2H2N2	2,4-dichloropyrimidine~ClC1=NC(Cl)=NC=C1~59~198	4,6-dichloropyrimidine~ClC1=CC(Cl)=NC=N1~68	2,6-dichloropyrazine~ClC1=CN=CC(Cl)=N1~56	2,3-dichloropyrazine~ClC1=NC=CN=C1Cl~23	3,6-dichloropyridazine~ClC1=NN=C(Cl)C=C1~69
C4Cl2H2N2O	4,5-dichloro-3(2H)-pyridazinone~OC1=NN=CC(Cl)=C1Cl~202
C4Cl2H2O2	but-2-enedioyl dichloride~O=C(Cl)C=CC(=O)Cl~260
C4Cl2H2O3	mucochloric acid~O=CC(Cl)=C(Cl)C(=O)O~127
C4Cl2H2S	2,5-dichlorothiophene~ClC1=CC=C(Cl)S1~-40~165	2,3-dichlorothiophene~ClC1=C(Cl)SC=C1~~174	3,4-dichlorothiophene~ClC1=CSC=C1Cl~1~185	2,4-dichlorothiophene~ClC1=CSC(Cl)=C1~~168
C4Cl2H3N3	2-amino-4,6-dichloropyrimidine~NC1=NC(Cl)=CC(Cl)=N1~215	5-amino-4,6-dichloropyrimidine~NC1=C(Cl)N=CN=C1Cl~145	4-amino-2,6-dichloropyrimidine~NC1=CC(Cl)=NC(Cl)=N1~271	5-amino-2,4-dichloropyrimidine~NC1=C(Cl)N=C(Cl)N=C1
C4Cl2H3N3S	2,4-dichloro-6-(methylthio)-1,3,5-triazine~CSC1=NC(Cl)=NC(Cl)=N1~58
C4Cl2H4	2,3-dichlorobuta-1,3-diene~C=C(Cl)C(=C)Cl~~101	1,4-dichlorobuta-1,3-diene~ClC=CC=CCl~38	dichlorobutadiene~C=CC=C(Cl)Cl	1,4-dichloro-2-butyne~ClCC#CCCl~164~164	1,2-dichlorobuta-1,3-diene~C=CC(Cl)=CCl
C4Cl2H4N2	4,5-dichloro-2-methylimidazole~CC1=NC(Cl)=C(Cl)N1
C4Cl2H4O2	succinyl chloride~O=C(Cl)CCC(=O)Cl~17~190	vinyl dichloroacetate~C=COC(=O)C(Cl)Cl	methyl 3,3-dichloroacrylate~COC(=O)C=C(Cl)Cl	4-chloro-3-oxobutyryl chloride~O=C(Cl)CC(=O)CCl
C4Cl2H4O3	chloroacetic anhydride~O=C(CCl)OC(=O)CCl~46~203	diglycolyl chloride~O=C(Cl)COCC(=O)Cl~122
C4Cl2H4O4	ethylene chloroformate~O=C(Cl)OCCOC(=O)Cl~~183
C4Cl2H6	1,4-dichloro-2-butene~ClCC=CCCl~-42~149	3-chloro-2-(chloromethyl)prop-1-ene~C=C(CCl)CCl~-14~138	1,3-dichloro-2-butene~CC(Cl)=CCCl~~131	3,4-dichloro-1-butene~C=CC(Cl)CCl~-61~116	1,3-dichloroisobutylene~CC(=CCl)CCl~~132	3,3-dichloroisobutylene~C=C(C)C(Cl)Cl~~110	dichlorobutene~CCC=C(Cl)Cl	2,3-dichlorobut-2-ene~CC(Cl)=C(C)Cl	dichloroisobutylene~CC(C)=C(Cl)Cl	2,3-dichlorobut-1-ene~C=C(Cl)C(C)Cl~~112	1,2-dichlorobut-2-ene~CC=C(Cl)CCl~~130
C4Cl2H6O	4-chlorobutyryl chloride~O=C(Cl)CCCCl~-49~174	2,3-bis(chloromethyl)oxirane~ClCC1OC1CCl	2,3-dichlorotetrahydrofuran~ClC1CCOC1Cl	2-chloroisobutyryl chloride~CC(C)(Cl)C(=O)Cl~~114	2,3-dichloro-2-methylpropanal~CC(Cl)(C=O)CCl	2-chlorobutyryl chloride~CCC(Cl)C(=O)Cl~~131	1,2-dichloro-1-ethoxyethene~CCOC(Cl)=CCl	1,3-dichlorobutan-2-one~CC(Cl)C(=O)CCl~~166	2,3-dichlorobutanal~CC(Cl)C(Cl)C=O
C4Cl2H6O2	2,3-dichloro-1,4-dioxane~ClC1OCCOC1Cl~30	methyl 2,3-dichloropropionate~COC(=O)C(Cl)CCl	1,2-dichloroethyl acetate~CC(=O)OC(Cl)CCl	3-chloropropyl chloroformate~O=C(Cl)OCCCCl~~177	ethyl dichloroacetate~CCOC(=O)C(Cl)Cl~~155	2,2-dichlorobutanoic acid~CCC(Cl)(Cl)C(=O)O	methyl 2,2-dichloropropionate~COC(=O)C(C)(Cl)Cl	2-chloroethyl 2-chloroacetate~O=C(CCl)OCCCl	methyl 3,3-dichloropropanoate~COC(=O)CC(Cl)Cl
C4Cl2H6O3	methyl 2,2-dichloro-2-methoxyacetate~COC(=O)C(Cl)(Cl)OC	3,3-dichloro-2-hydroxy-2-methylpropionic acid~CC(O)(C(=O)O)C(Cl)Cl
C4Cl2H6Si	divinyldichlorosilane~C=C[Si](Cl)(Cl)C=C~~118	1,1-dichloro-1-silacyclo-3-pentene~Cl[Si]1(Cl)CC=CC1
C4Cl2H7NSi	dichloro(2-cyanoethyl)methylsilane~C[Si](Cl)(Cl)CCC#N~~216
C4Cl2H8	2,3-dichlorobutane~CC(Cl)C(C)Cl~-80~118	1,2-dichloro-2-methylpropane~CC(C)(Cl)CCl~~108	1,4-dichlorobutane~ClCCCCCl~-39~155	1,1-dichlorobutane~CCCC(Cl)Cl~~115	1,2-dichlorobutane~CCC(Cl)CCl~~124	isobutylene dichloride~CC(C)C(Cl)Cl~~105	1,3-dichlorobutane~CC(Cl)CCCl~~134	1,3-dichloro-2-methylpropane~CC(CCl)CCl~~136	2,2-dichlorobutane~CCC(C)(Cl)Cl~-74~102
C4Cl2H8O	bis(2-chloroethyl) ether~ClCCOCCCl~-47~178	1,2-dichloroethyl ethyl ether~CCOC(Cl)CCl~~144	1,3-dichloro-2-methyl-2-propanol~CC(O)(CCl)CCl~~174
C4Cl2H8O2	1,2-bis(chloromethoxy)ethane~ClCOCCOCCl	1,4-dichlorobutane-2,3-diol~OC(CCl)C(O)CCl~126	2,2-dichloro-1,4-butanediol~OCCC(Cl)(Cl)CO~80
C4Cl2H8S2	bis(2-chloroethyl) disulfide~ClCCSSCCCl
C4Cl2H8S3	bis(2-chloroethyl)trisulfane~ClCCSSSCCCl
C4Cl2H8Si	1,1-dichlorosilolane~Cl[Si]1(Cl)CCCC1~140~142	ethylvinyldichlorosilane~C=C[Si](Cl)(Cl)CC~~122	allyl(dichloro)methylsilane~C=CC[Si](C)(Cl)Cl~~120
C4Cl2H9N	tert-butyldichloroamine~CC(C)(C)N(Cl)Cl
C4Cl2H9O2P	butyl phosphorodichloridate~CCCCOP(=O)(Cl)Cl
C4Cl2H9O3P	bis(2-chloroethyl) phosphonate~OP(OCCCl)OCCCl
C4Cl2H9P	tert-butyldichlorophosphine~CC(C)(C)P(Cl)Cl~46~147
C4Cl2HNO2	dichloromaleimide~O=C1NC(=O)C(Cl)=C1Cl~179
C4Cl2O2	3,4-dichlorocyclobut-3-ene-1,2-dione~O=C1C(=O)C(Cl)=C1Cl
C4Cl2O3	dichloromaleic anhydride~O=C1OC(=O)C(Cl)=C1Cl~118~122
C4Cl3F3H2	1,1,2-trichloro-2,3,3-trifluorocyclobutane~FC1(F)CC(Cl)(Cl)C1(F)Cl~~120
C4Cl3H3	trichloro-1,3-butadiene~C=C(Cl)C(Cl)=CCl~~34	tcbd~C=CC(Cl)=C(Cl)Cl
C4Cl3H3N2S	1-(trichloromethylmercapto) pyrazole~ClC(Cl)(Cl)SN1C=CC=N1
C4Cl3H3O2	4-(trichloromethyl)-2-oxetanone~O=C1CC(C(Cl)(Cl)Cl)O1	methyl trichloropropenoate~COC(=O)C(Cl)=C(Cl)Cl
C4Cl3H3OS	methyl trichlorothioacrylate~COC(=S)C(Cl)=C(Cl)Cl
C4Cl3H5	2,3,4-trichloro-1-butene~C=C(Cl)C(Cl)CCl	3,3,3-trichloro-2-methyl-1-propene~C=C(C)C(Cl)(Cl)Cl	1,1,3-trichloro-2-methylprop-1-ene~CC(CCl)=C(Cl)Cl~~154
C4Cl3H5O	butylchloral~CC(Cl)C(Cl)(Cl)C=O~~166	trichlorobutylene oxide~ClC(Cl)(Cl)CC1CO1	2,3,3-trichlorooxolane~ClC1OCCC1(Cl)Cl	2,2,4-trichlorobutanal~O=CC(Cl)(Cl)CCCl
C4Cl3H5O2	ethyl trichloroacetate~CCOC(=O)C(Cl)(Cl)Cl~237	2,2,2-trichloroethyl acetate~CC(=O)OCC(Cl)(Cl)Cl	2,2,3-trichlorobutanoic acid~CC(Cl)C(Cl)(Cl)C(=O)O	methyl 2,3,3-trichloropropanoate~COC(=O)C(Cl)C(Cl)Cl
C4Cl3H6NO	ethyl 2,2,2-trichloroacetimidate~CCOC(=N)C(Cl)(Cl)Cl	2-(trichloromethyl)-1,3-oxazolidine~ClC(Cl)(Cl)C1NCCO1~75	2,2,2-trichloro-N,N-dimethylacetamide~CN(C)C(=O)C(Cl)(Cl)Cl
C4Cl3H6NO2	N-(2,2,2-trichloro-1-hydroxyethyl)acetamide~CC(=O)NC(O)C(Cl)(Cl)Cl
C4Cl3H6NSi	3-cyanopropyltrichlorosilane~N#CCCC[Si](Cl)(Cl)Cl
C4Cl3H7	1,2,3-trichloroisobutane~CC(Cl)(CCl)CCl~~162	1,2,3-trichlorobutane~CC(Cl)C(Cl)CCl~~168	1,1,2-trichloro-2-methylpropane~CC(C)(Cl)C(Cl)Cl	1,1,1-trichlorobutane~CCCC(Cl)(Cl)Cl~~134	1,1,3-trichlorobutane~CC(Cl)CC(Cl)Cl~~152	1,1,2-trichlorobutane~CCC(Cl)C(Cl)Cl	1,2,4-trichlorobutane~ClCCC(Cl)CCl	1,1,4-trichlorobutane~ClCCCC(Cl)Cl~~184
C4Cl3H7O	chlorobutanol~CC(C)(O)C(Cl)(Cl)Cl~99~169
C4Cl3H7O2	2,2,2-trichloro-1-ethoxyethanol~CCOC(O)C(Cl)(Cl)Cl~56~116
C4Cl3H7O2Si	methyl 3-(trichlorosilyl)propanoate~COC(=O)CC[Si](Cl)(Cl)Cl	2-(trichlorosilyl)ethyl acetate~CC(=O)OCC[Si](Cl)(Cl)Cl
C4Cl3H9Si	dichloro(3-chloropropyl)methylsilane~C[Si](Cl)(Cl)CCCCl	butyltrichlorosilane~CCCC[Si](Cl)(Cl)Cl~148~148	isobutyltrichlorosilane~CC(C)C[Si](Cl)(Cl)Cl~~143	tert-butyltrichlorosilane~CC(C)(C)[Si](Cl)(Cl)Cl~98~142
C4Cl3HN2	2,4,6-trichloropyrimidine~ClC1=CC(Cl)=NC(Cl)=N1~22~212
C4Cl3HS	2,3,4-trichlorothiophene~ClC1=CSC(Cl)=C1Cl	2,3,5-trichlorothiophene~ClC1=CC(Cl)=C(Cl)S1~-16~199
C4Cl4H2	1,1,2,3-tetrachlorobuta-1,3-diene~C=C(Cl)C(Cl)=C(Cl)Cl~~159	1,1,4,4-tetrachlorobuta-1,3-diene~ClC(Cl)=CC=C(Cl)Cl
C4Cl4H4O2	2-chloroethyl trichloroacetate~O=C(OCCCl)C(Cl)(Cl)Cl	methyl 2,2,3,3-tetrachloropropanoate~COC(=O)C(Cl)(Cl)C(Cl)Cl
C4Cl4H6	1,2,3,4-tetrachlorobutane~ClCC(Cl)C(Cl)CCl~74	1,2,3-trichloro-2-(chloromethyl)propane~ClCC(Cl)(CCl)CCl~~208	1,2,3,3-tetrachlorobutane~CC(Cl)(Cl)C(Cl)CCl~~90	1,1,2,3-tetrachloro-2-methylpropane~CC(Cl)(CCl)C(Cl)Cl~-46~191
C4Cl4H6O	2,4,4,4-tetrachlorobutan-1-ol~OCC(Cl)CC(Cl)(Cl)Cl~~247
C4Cl4H6Si	2-(chloromethyl)allyltrichlorosilane~C=C(CCl)C[Si](Cl)(Cl)Cl
C4Cl4H8Si	2-(chloromethyl)propyltrichlorosilane~CC(CCl)C[Si](Cl)(Cl)Cl~~192
C4Cl4N2	2,4,5,6-tetrachloropyrimidine~ClC1=NC(Cl)=C(Cl)C(Cl)=N1~69
C4Cl4O	perchlorocyclobutenone~O=C1C(Cl)=C(Cl)C1(Cl)Cl~~176
C4Cl4S	tetrachlorothiophene~ClC1=C(Cl)C(Cl)=C(Cl)S1~30~233
C4Cl5H5	pentachlorobutane~ClCC(Cl)C(Cl)C(Cl)Cl	1,1,1,2,3-pentachloro-2-methylpropane~CC(Cl)(CCl)C(Cl)(Cl)Cl	1,2,2,3,4-pentachlorobutane~ClCC(Cl)C(Cl)(Cl)CCl
C4Cl6	hexachloro-1,3-butadiene~ClC(Cl)=C(Cl)C(Cl)=C(Cl)Cl~-21~216
C4Cl6H2	1,1,2,3,3,4-hexachloro-1-butene~ClCC(Cl)(Cl)C(Cl)=C(Cl)Cl~11
C4Cl6H4	hexachlorobutane~ClC(Cl)(Cl)CCC(Cl)(Cl)Cl
C4ClF2H3O	1-chloro-3,3-difluoro-2-methoxy-cyclopropene~COC1=C(Cl)C1(F)F
C4ClF2H5O2	ethyl chlorodifluoroacetate~CCOC(=O)C(F)(F)Cl~~96
C4ClF3H2	1-chloro-2,3,3-trifluorocyclobutene~FC1=C(Cl)CC1(F)F
C4ClF3H4	1-chloro-1,2,2-trifluorocyclobutane~FC1(F)CCC1(F)Cl~~81	1-chloro-3,3,3-trifluoro-2-methylpropene~C=C(CCl)C(F)(F)F~-120~46
C4ClF3H6O	ethoxyflurane~CCOC(F)(F)C(F)Cl~~89
C4ClF3N2	5-chloro-2,4,6-trifluoropyrimidine~FC1=NC(F)=C(Cl)C(F)=N1~~114
C4ClF4H3	1-chloro-2,2,3,3-tetrafluorocyclobutane~FC1(F)CC(Cl)C1(F)F~~74
C4ClFH6O2	ethyl chlorofluoroacetate~CCOC(=O)C(F)Cl~~129
C4ClFH8	1-chloro-4-fluorobutane~FCCCCCl~~115	1-chloro-1-fluoro-2-methylpropane~CC(C)C(F)Cl~-69~82
C4ClH10N	2-chloro-N,N-dimethylethanamine~CN(C)CCCl~~109	N-chloro-2-methylpropan-2-amine~CC(C)(C)NCl
C4ClH10O2P	diethyl chlorophosphite~CCOP(Cl)OCC~~153
C4ClH10O3P	diethyl chlorophosphate~CCOP(=O)(Cl)OCC~96
C4ClH10P	chlorodiethylphosphine~CCP(Cl)CC~~132
C4ClH11O3Si	chloromethyltrimethoxysilane~CO[Si](CCl)(OC)OC~~156
C4ClH11Si	chloromethyltrimethylsilane~C[Si](C)(C)CCl~~98	ethyldimethylchlorosilane~CC[Si](C)(C)Cl~~90
C4ClH12N2P	bis(dimethylamino)chlorophosphine~CN(C)P(Cl)N(C)C~-33
C4ClH12NSi	dimethylaminodimethylchlorosilane~CN(C)[Si](C)(C)Cl~~108
C4ClH2NOS	1,3-thiazine-6-one-4-ol~O=C1C=C(Cl)N=CS1
C4ClH3N2	2-chloropyrimidine~ClC1=NC=CC=N1~67~76	2-chloropyrazine~ClC1=NC=CN=C1~100~154
C4ClH3N2O	5-chloro-2-hydroxypyrimidine~O=C1N=CC(Cl)=CN1~238
C4ClH3N2O2	6-chlorouracil~O=C1C=C(Cl)NC(=O)N1~300	5-chlorouracil~O=C1NC=C(Cl)C(=O)N1	5-chloropyrimidine-4,6-diol~O=C1NC=NC(O)=C1Cl~260
C4ClH3N2O3	5-chlorobarbituric acid~O=C1NC(=O)C(Cl)C(=O)N1~346
C4ClH3O	2-chlorofuran~ClC1=CC=CO1~~78	3-chlorofuran~ClC1=COC=C1~~80
C4ClH3O2	propargyl chloroformate~C#CCOC(=O)Cl
C4ClH3S	2-chlorothiophene~ClC1=CC=CS1~-72~126	3-chlorothiophene~ClC1=CSC=C1~-62~136
C4ClH4N	3-chloromethacrylonitrile~CC(C#N)=CCl
C4ClH4N3	3-amino-6-chloropyridazine~NC1=NN=C(Cl)C=C1~220	2-amino-6-chloropyrazine~NC1=NC(Cl)=CN=C1~153	2-amino-5-chloropyrimidine~NC1=NC=C(Cl)C=N1~235
C4ClH4N3O	2-amino-4-chloro-6-hydroxypyrimidine~NC1=NC(=O)C=C(Cl)N1~261	5-amino-6-chloropyrimidin-4-ol~NC1=C(Cl)NC=NC1=O
C4ClH4NO2	N-chlorosuccinimide~O=C1CCC(=O)N1Cl~150~216
C4ClH4NOS	5-chloro-2-methyl-4-isothiazolin-3-one~CN1SC(Cl)=CC1=O~52
C4ClH4NS	2-chloroallyl isothiocyanate~C=C(Cl)CN=C=S
C4ClH5	chloroprene~C=CC(=C)Cl~-130~59	1-chloro-2-butyne~CC#CCCl~~102	1-chlorobutadiene~C=CC=CCl~~67	3-chloro-1-butyne~C#CC(C)Cl~~68	4-chloro-1,2-butadiene~C=C=CCCl~~88
C4ClH5N2	3-chloro-5-methyl-1H-pyrazole~CC1=CC(Cl)=NN1	5-chloro-1-methylimidazole~CN1C=NC=C1Cl~~251	4-chloro-1-methyl-1H-imidazole~CN1C=NC(Cl)=C1
C4ClH5N4	3-chloro-6-hydrazinopyridazine~NN=C1C=CC(Cl)=NN1~136	4-chloro-2,6-diaminopyrimidine~NC1=CC(Cl)=NC(N)=N1~200	6-chloropyrimidine-4,5-diamine~NC1=C(N)C(Cl)=NC=N1~252
C4ClH5N4O	6-chloro-3-hydroxy-2-iminopyrimidin-4-amine~N=C1N=C(Cl)C=C(N)N1O~193
C4ClH5O	2-butenoyl chloride~CC=CC(=O)Cl~73~122	2-chlorocrotonaldehyde~CC=C(Cl)C=O~191	methacryloyl chloride~C=C(C)C(=O)Cl~-60~97	4-chlorobut-2-yn-1-ol~OCC#CCCl
C4ClH5O2	methyl 2-chloroacrylate~C=C(Cl)C(=O)OC	allyl chloroformate~C=CCOC(=O)Cl~~110	vinyl chloroacetate~C=COC(=O)CCl	3-chlorobut-2-enoic acid~CC(Cl)=CC(=O)O~94	3-chlorodihydrofuran-2(3H)-one~O=C1OCCC1Cl	methyl 3-chloro-2-propenoate~COC(=O)C=CCl	isopropenyl chloroformate~C=C(C)OC(=O)Cl~~102	2-chlorobut-2-enoic acid~CC=C(Cl)C(=O)O	4-chlorocrotonic acid~O=C(O)C=CCCl
C4ClH5O2S	(2-chloro-2-oxoethyl) ethanethioate~CC(=O)SCC(=O)Cl
C4ClH5O3	ethyl chlorooxoacetate~CCOC(=O)C(=O)Cl~157	methyl malonyl chloride~COC(=O)CC(=O)Cl	acetoxyacetyl chloride~CC(=O)OCC(=O)Cl~160	4-(chloromethyl)-1,3-dioxolan-2-one~O=C1OCC(CCl)O1
C4ClH6N	4-chlorobutyronitrile~N#CCCCCl~~175	3-chloro-2-methylpropionitrile~CC(C#N)CCl
C4ClH6N3	3-chloro-4,5-dimethyl-1,2,4-triazole~CC1=NN=C(Cl)N1C	3-chloro-1,5-dimethyl-1H-1,2,4-triazole~CC1=NC(Cl)=NN1C	5-chloro-1,3-dimethyl-1H-1,2,4-triazole~CC1=NN(C)C(Cl)=N1
C4ClH6N5	4-chloro-6-hydrazinylpyrimidin-5-amine~NNC1=NC=NC(Cl)=C1N
C4ClH6NO	4-chloro-3-hydroxybutanenitrile~N#CCC(O)CCl	3-chloropropyl isocyanate~O=C=NCCCCl
C4ClH6NO2	5-chloromethyl-2-oxazolidinone~O=C1NCC(CCl)O1~106
C4ClH6NO3	methyl (2-chloroacetyl)carbamate~COC(=O)NC(=O)CCl
C4ClH6NS	3-chloropropyl isothiocyanate~S=C=NCCCCl
C4ClH7	3-chloro-2-methylpropene~C=C(C)CCl~-79~72	1-chloro-2-methylpropene~CC(C)=CCl~~68	3-chloro-1-butene~C=CC(C)Cl~~64	2-chloro-2-butene~CC=C(C)Cl~-117~65	1-chloro-1-butene~CCC=CCl~~68	crotyl chloride~CC=CCCl~~73	chlorocyclobutane~ClC1CCC1~156	(chloromethyl)cyclopropane~ClCC1CC1~-91~87	2-chloro-1-butene~C=C(Cl)CC~~58	4-chloro-1-butene~C=CCCCl~~74
C4ClH7N2O2	N-(2-chloroethyl)-N-nitrosoacetamide~CC(=O)N(CCCl)N=O
C4ClH7N2O3	methyl N-(2-chloroethyl)-N-nitroso-carbamate~COC(=O)N(CCCl)N=O
C4ClH7O	2-chloroethyl vinyl ether~C=COCCCl~-70~108	isobutyryl chloride~CC(C)C(=O)Cl~-90~92	butyryl chloride~CCCC(=O)Cl~-89~101	3-chloro-2-butanone~CC(=O)C(C)Cl~110~129	4-chlorobut-2-en-1-ol~OCC=CCCl	2-(chloromethyl)-2-methyloxirane~CC1(CCl)CO1~~122	4-chloro-2-butanone~CC(=O)CCCl	1-chloro-2-hydroxy-3-butene~C=CC(O)CCl~~146	2-chloroisobutyraldehyde~CC(C)(Cl)C=O~~90	1-chlorobutan-2-one~CCC(=O)CCl~~138	2-chloro-3-buten-1-ol~C=CC(Cl)CO	4-chlorobutanal~O=CCCCCl	2-chlorovinyl ethyl ether~CCOC=CCl	3-chloro-2-buten-1-ol~CC(Cl)=CCO
C4ClH7O2	ethyl chloroacetate~CCOC(=O)CCl~-21~144	2-chloroethyl acetate~CC(=O)OCCCl~~129	isopropyl chloroformate~CC(C)OC(=O)Cl~~105	methyl 2-chloropropionate~COC(=O)C(C)Cl~~132	methyl 3-chloropropanoate~COC(=O)CCCl~~156	4-chlorobutyric acid~O=C(O)CCCCl~16	propyl chloroformate~CCCOC(=O)Cl~~111	2-chlorobutyric acid~CCC(Cl)C(=O)O~77	3-chlorobutyric acid~CC(Cl)CC(=O)O~44	2-chloro-2-methylpropanoic acid~CC(C)(Cl)C(=O)O~31	2-(chloromethyl)-1,3-dioxolane~ClCC1OCCO1~~158	3-chloro-2-methylpropanoic acid~CC(CCl)C(=O)O	ethoxyacetyl chloride~CCOCC(=O)Cl~~125
C4ClH7O3	2-methoxyethyl chloroformate~COCCOC(=O)Cl	2-hydroxyethyl chloroacetate~O=C(CCl)OCCO~44
C4ClH7OS	propyl chlorothioformate~CCCSC(=O)Cl~~155
C4ClH7S	2-chloroethyl vinyl sulfide~C=CSCCCl
C4ClH8N3O2	chloroethylmethylnitrosourea~CN(N=O)C(=O)NCCCl
C4ClH8NO	4-chloromorpholine~ClN1CCOCC1	2-chloro-N-ethylacetamide~CCNC(=O)CCl~129	N-(2-chloroethyl)acetamide~CC(=O)NCCCl	2-chloro-2-nitroso-butane~CCC(C)(Cl)N=O	2-chlorobutyramide~CCC(Cl)C(N)=O~75
C4ClH8NO2	2-chloro-N-methoxy-N-methylacetamide~CON(C)C(=O)CCl~39	2-chloro-N-(2-hydroxyethyl)acetamide~O=C(CCl)NCCO
C4ClH8NOS	4-morpholinesulfenyl chloride~ClSN1CCOCC1
C4ClH8O2P	2-chloro-4-methyl-1,3,2-dioxaphosphinane~CC1CCOP(Cl)O1
C4ClH9	2-chloro-2-methylpropane~CC(C)(C)Cl~-26~51	1-chlorobutane~CCCCCl~-123~78	2-chlorobutane~CCC(C)Cl~-140~68	1-chloro-2-methylpropane~CC(C)CCl~-130~69
C4ClH9O	4-chloro-1-butanol~OCCCCCl~~84	2-chloroethyl ethyl ether~CCOCCCl~-60~98	1-chloro-2-methyl-2-propanol~CC(C)(O)CCl~-20~128	3-chlorobutan-2-ol~CC(O)C(C)Cl	tert-butyl hypochlorite~CC(C)(C)OCl~~78	1-chloro-1-ethoxyethane~CCOC(C)Cl~~94	1-chloro-3-methoxypropane~COCCCCl~111	1-(chloromethyloxy)propane~CCCOCCl~~109	2-chloro-1-methoxypropane~COCC(C)Cl	1-chlorobutan-2-ol~CCC(O)CCl~~141	4-chloro-2-butanol~CC(O)CCCl	1-chloro-2-methoxypropane~COC(C)CCl	3-chloro-2-methyl-1-propanol~CC(CO)CCl
C4ClH9O2	chloroacetaldehyde dimethyl acetal~COC(CCl)OC~~128	2-methoxyethoxymethyl chloride~COCCOCCl~201	2-(2-chloroethoxy)ethanol~OCCOCCCl~~194	3-chloro-2-methylpropane-1,2-diol~CC(O)(CO)CCl
C4ClH9Si	chloroethenyldimethylsilane~C=C[Si](C)(C)Cl~~82	1-chloro-1-methylsiletane~C[Si]1(Cl)CCC1
C4ClHN2	2-chlorobut-2-enedinitrile~N#CC=C(Cl)C#N
C4ClHO3	2-chloro maleic anhydride~O=C1C=C(Cl)C(=O)O1~33~196
C4F2	1,4-difluoro-1,3-butadiyne~FC#CC#CF
C4F2H10NP	N,N-diethylphosphonamidous difluoride~CCN(CC)P(F)F
C4F2H10Si	diethyldifluorosilane~CC[Si](F)(F)CC~-79~61
C4F2H2N2	2,4-difluoropyrimidine~FC1=NC(F)=NC=C1	4,6-difluoropyrimidine~FC1=CC(F)=NC=N1	3,6-difluoropyridazine~FC1=NN=C(F)C=C1	2,6-difluoropyrazine~FC1=CN=CC(F)=N1	2,3-difluoropyrazine~FC1=NC=CN=C1F
C4F2H4NP	difluoro-pyrrol-1-yl-phosphane~FP(F)N1C=CC=C1
C4F2H4O3	fluoroacetic anhydride~O=C(CF)OC(=O)CF
C4F2H4O4	2,2-difluorobutanedioic acid~O=C(O)CC(F)(F)C(=O)O~144
C4F2H6O2	ethyl difluoroacetate~CCOC(=O)C(F)F~~100	2,2-difluoroethyl acetate~CC(=O)OCC(F)F~~105
C4F2H6Si	1,1-difluoro-1-silacyclo-3-pentene~F[Si]1(F)CC=CC1
C4F2H7NO	2,2-difluoro-N,N-dimethylacetamide~CN(C)C(=O)C(F)F
C4F2H8	1,4-difluorobutane~FCCCCF~~78	1,1-difluoro-2-methylpropane~CC(C)C(F)F	2,2-difluorobutane~CCC(C)(F)F~-114~31
C4F2H9N	t-butyldifluoroamine~CC(C)(C)N(F)F
C4F2H9P	tert-butyldifluorophosphine~CC(C)(C)P(F)F
C4F2O3	difluoromaleic anhydride~O=C1OC(=O)C(F)=C1F
C4F3H3	1,1,2-trifluorobuta-1,3-diene~C=CC(F)=C(F)F~-108~8
C4F3H3N2	3-(trifluoromethyl)pyrazole~FC(F)(F)C1=CC=NN1
C4F3H3O	1,3,3-trifluoro-2-methoxycyclopropene~COC1=C(F)C1(F)F
C4F3H3O2	2-(trifluoromethyl)acrylic acid~C=C(C(=O)O)C(F)(F)F~52~147	vinyl trifluoroacetate~C=COC(=O)C(F)(F)F~~40
C4F3H3O3	methyl trifluoropyruvate~COC(=O)C(=O)C(F)(F)F	methyl 2,2,3-trifluoro-3-oxopropanoate~COC(=O)C(F)(F)C(=O)F
C4F3H4NO	2-(trifluoromethyl)lactonitrile~CC(O)(C#N)C(F)(F)F
C4F3H5	2-(trifluoromethyl)propene~C=C(C)C(F)(F)F
C4F3H5O	fluroxene~C=COCC(F)(F)F~~42
C4F3H5O2	ethyl trifluoroacetate~CCOC(=O)C(F)(F)F~~61	2,2,2-trifluoroethyl acetate~CC(=O)OCC(F)(F)F	4,4,4-trifluorobutyric acid~O=C(O)CCC(F)(F)F~33
C4F3H5OS	ethyl trifluorothioacetate~CCSC(=O)C(F)(F)F~~91
C4F3H6NO	2,2,2-trifluoro-N,N-dimethylacetamide~CN(C)C(=O)C(F)(F)F
C4F3H6NO2	N-(2-hydroxyethyl)trifluoroacetamide~O=C(NCCO)C(F)(F)F	3-amino-4,4,4-trifluorobutanoic acid~NC(CC(=O)O)C(F)(F)F
C4F3H7	1,1,1-trifluorobutane~CCCC(F)(F)F
C4F3H7N2O	N-nitroso-2,2,2-trifluorodiethylamine~CCN(CC(F)(F)F)N=O
C4F3H7O	4,4,4-trifluoro-1-butanol~OCCCC(F)(F)F~~125	tfee~CCOCC(F)(F)F~~79	2-trifluoromethyl-2-propanol~CC(C)(O)C(F)(F)F~21~81
C4F3H7O2	1-ethoxy-2,2,2-trifluoroethanol~CCOC(O)C(F)(F)F~~104
C4F3H8N	4,4,4-trifluorobutylamine~NCCCC(F)(F)F	dimethyl(2,2-difluoroethyl)amine~CN(C)CC(F)(F)F
C4F3H9Si	(trifluoromethyl)trimethylsilane~C[Si](C)(C)C(F)(F)F~~55
C4F3HN2	2,4,6-trifluoropyrimidine~FC1=CC(F)=NC(F)=N1~~98
C4F3N	4,4,4-trifluoro-2-butynenitrile~N#CC#CC(F)(F)F
C4F4	tetrafluorobutatriene~FC(F)=C=C=C(F)F
C4F4H2	1,1,4,4-tetrafluoro-1,3-butadiene~FC(F)=CC=C(F)F~4
C4F4H4	1,1,2,2-tetrafluorocyclobutane~FC1(F)CCC1(F)F
C4F4H4O2	methyl tetrafluoropropionate~COC(=O)C(F)C(F)(F)F~~96
C4F4H6O	3,3,4,4-tetrafluorobutan-2-ol~CC(O)C(F)(F)C(F)F	3,3,4,4-tetrafluoro-1-butanol~OCCC(F)(F)C(F)F
C4F4H6O2	2,2,3,3-tetrafluoro-1,4-butanediol~OCC(F)(F)C(F)(F)CO~84
C4F4H7N	tetrafluorodiethylamine~CCN(F)CC(F)(F)F
C4F4H8N2	1,2-bis(difluoramino)isobutane~CC(C)(CN(F)F)N(F)F
C4F4N2	2,4,5,6-tetrafluoropyrimidine~FC1=NC(F)=C(F)C(F)=N1	tetrafluoropyridazine~FC1=C(F)C(F)=C(F)N=N1
C4F4O2	3,3,4,4-tetrafluorocyclobutane-1,2-dione~O=C1C(=O)C(F)(F)C1(F)F~~35
C4F5H3	3,3,4,4,4-pentafluorobut-1-ene~C=CC(F)(F)C(F)(F)F~~6
C4F5H3O	3,3,4,4,4-pentafluoro-2-butanone~CC(=O)C(F)(F)C(F)(F)F~~40
C4F5H5	1,1,1,3,3-pentafluorobutane~CC(F)(F)CC(F)(F)F~~40
C4F5H5O	3,3,4,4,4-pentafluorobutan-2-ol~CC(O)C(F)(F)C(F)(F)F~~84	3,3,4,4,4-pentafluorobutan-1-ol~OCCC(F)(F)C(F)(F)F	1-ethoxy-1,1,2,2,2-pentafluoroethane~CCOC(F)(F)C(F)(F)F~~28
C4F5H5S	3,3,4,4,4-pentafluorobutane-1-thiol~FC(F)(F)C(F)(F)CCS
C4F6	hexafluoro-2-butyne~FC(F)(F)C#CC(F)(F)F~-117~-25	hexafluorocyclobutene~FC1=C(F)C(F)(F)C1(F)F~-60~2	hexafluoro-1,3-butadiene~FC(F)=C(F)C(F)=C(F)F~-132~5
C4F6H2	1,1,1,4,4,4-hexafluoro-2-butene~FC(F)(F)C=CC(F)(F)F~~33
C4FH	1-fluorobuta-1,3-diyne~C#CC#CF
C4FH12N2P	bis(dimethylamino)fluorophosphine~CN(C)P(F)N(C)C
C4FH3N2	2-fluoropyrimidine~FC1=NC=CC=N1~18
C4FH3N2O	5-fluoro-4-hydroxypyrimidine~O=C1NC=NC=C1F~204	5-fluoropyrimidin-2-ol~O=C1N=CC(F)=CN1
C4FH3N2O2	5-fluorouracil~O=C1NC=C(F)C(=O)N1~284~369
C4FH3S	2-fluorothiophene~FC1=CC=CS1
C4FH4N3O	5-fluorocytosine~NC1=C(F)C=NC(=O)N1~296
C4FH5	2-fluoro-1-methylenecyclopropane~C=C1CC1F
C4FH6N	4-fluorobutanenitrile~N#CCCCF
C4FH6NO	3-fluoropropyl isocyanate~O=C=NCCCF
C4FH7N2O3	2-fluoroethyl methyl(nitroso)carbamate~CN(N=O)C(=O)OCCF
C4FH7O	2-methylpropanoyl fluoride~CC(C)C(=O)F~~62	4-fluorobutanal~O=CCCCF	butanoyl fluoride~CCCC(=O)F~~67
C4FH7O2	2-fluoroethyl acetate~CC(=O)OCCF~~119	4-fluorobutanoic acid~O=C(O)CCCF	isopropyl fluoromethanoate~CC(C)OC(=O)F~~82
C4FH9	1-fluorobutane~CCCCF~-134~31	2-fluorobutane~CCC(C)F~-121~23	2-fluoro-2-methylpropane~CC(C)(C)F~-77~12
C4FH9N2O	1-(2-fluoroethyl)-3-methylurea~CNC(=O)NCCF
C4FH9O	4-fluoro-1-butanol~OCCCCF
C4H10	Butane~CCCC~-138~0	Isobutane~CC(C)C~-160~-12
C4H10N2	piperazine~C1CNCCN1~111~149	azoethane~CCN=NCC~~58	1-aminopyrrolidine~NN1CCCC1	hexahydropyridazin~C1CCNNC1	1,2-dimethyl-1,2-diazetidine~CN1CCN1C	3-ethyl-3-methyldiaziridine~CCC1(C)NN1	N-(propan-2-ylideneamino)methanamine~CNN=C(C)C	1,3,3-trimethyldiaziridine~CN1NC1(C)C	2-butene-1,4-diamine~NCC=CCN~~168	N-(ethylideneamino)-N-methyl-methanamine~CC=NN(C)C
C4H10N2O	N-nitrosodiethylamine~CCN(CC)N=O~~172	methylpropylnitrosamine~CCCN(C)N=O	trimethylurea~CNC(=O)N(C)C~74~232	isopropylurea~CC(C)NC(N)=O~120	4-aminobutyramide~NCCCC(N)=O	4-aminomorpholine~NN1CCOCC1~~166	N-n-propyl-N-formylhydrazine~CCCN(N)C=O	butanehydrazide~CCCC(=O)NN~46~138	n-propylurea~CCCNC(N)=O~108	butylnitrosamine~CCCCNN=O	N',N'-dimethylacetohydrazide~CC(=O)NN(C)C~95	N-acetylethylenediamine~CC(=O)NCCN~51
C4H10N2O2	2,4-diaminobutanoic acid~NCCC(N)C(=O)O~118	eena~CCN(CCO)N=O	3-(methylamino)-(dl)-alanine~CNCC(N)C(=O)O~166	methoxymethyl-ethylnitrosamine~CCN(COC)N=O	N-(1-methoxyethyl)-N-methyl-nitrous amide~COC(C)N(C)N=O	2-amino-N-hydroxybutanamide~CCC(N)C(=O)NO	3-(hydroxymethyl)-1,1-dimethyl-urea~CN(C)C(=O)NCO
C4H10N2O3	N-nitrosodiethanolamine~O=NN(CCO)CCO~200	N-(hydroperoxymethyl)-N-nitrosopropylamine~CCCN(COO)N=O
C4H10N2OS	N-(2-aminoethyl) mercaptoacetamide~NCCNC(=O)CS
C4H10N2S	trimethylthiourea~CNC(=S)N(C)C~88	propylthiourea~CCCNC(N)=S~109
C4H10N2S2	methyl N-(dimethylamino)carbamodithioate~CSC(=S)NN(C)C
C4H10N4O2	succinohydrazide~NNC(=O)CCC(=O)NN~166	ethanediurea~NC(=O)NCCNC(N)=O~192
C4H10NO2P	N,N-dimethyl-1,3,2-dioxaphospholan-2-amine~CN(C)P1OCCO1	2-methoxy-3-methyl-1,3,2-oxazaphospholidine~COP1OCCN1C
C4H10O	Diethyl ether~CCOCC~-116~34	2-butanol~CCC(C)O~-88~99	Butanol~CCCCO~-89~118	tert-butanol~CC(C)(C)O~26~82	2-methyl-1-propanol~CC(C)CO~-102~108	1-methoxypropane~CCCOC~~38	2-methoxypropane~COC(C)C~~31
C4H10O2	2-ethoxyethanol~CCOCCO~-70~135	tert-butyl hydroperoxide~CC(C)(C)OO~6	1,2-dimethoxyethane~COCCOC~-69~85	2-methyl-1,2-propanediol~CC(C)(O)CO~~177	2-methoxy-1-propanol~COC(C)CO~~130	2,3-butanediol~CC(O)C(C)O~8~182	1,3-butanediol~CC(O)CCO~-77~208	1,4-butanediol~OCCCCO~20~230	1-methoxy-2-propanol~COCC(C)O~-96~120	methoxypropanol~CCC(O)OC~~118	1,1-dimethoxyethane~COC(C)OC~-113~63	1,2-butanediol~CCC(O)CO~-50~196	3-methoxy-1-propanol~COCCCO~~66	2-methyl-1,3-propanediol~CC(CO)CO~-91~221	ethylperoxyethane~CCOOCC~-70~46	n-butylhydroperoxide~CCCCOO
C4H10O2S	thiodiglycol~OCCSCCO~-10~282	3-(methylthio)-1,2-propanediol~CSCC(O)CO
C4H10O2S2	dithiothreitol~OC(CS)C(O)CS~42~128	2-hydroxyethyl disulfide~OCCSSCCO~26
C4H10O3	diethylene glycol~OCCOCCO~-10~246	1,2,4-butanetriol~OCCC(O)CO~-20	trimethoxymethane~COC(OC)OC~15~100	tris(hydroxymethyl)methane~OCC(CO)CO~182	3-methoxy-1,2-propanediol~COCC(O)CO~~220	1,2,3-butanetriol~CC(O)C(O)CO~~170	2-(methoxymethoxy)ethanol~COCOCCO~~168	2-methoxypropane-1,3-diol~COC(CO)CO
C4H10O3S	diethyl sulfite~CCOS(=O)OCC~~158
C4H10O4	1,2,3,4-butanetetrol~OCC(O)C(O)CO~118~330
C4H10O4S	diethyl sulfate~CCOS(=O)(=O)OCC~-26~208	butyl hydrogen sulfate~CCCCOS(=O)(=O)O
C4H10OS	methionol~CSCCCO	2-(ethylthio)ethanol~CCSCCO~-100~175	3-mercapto-2-butanol~CC(O)C(C)S	1-(methylthio)-2-propanol~CSCC(C)O	3-mercapto-2-methylpropanol~CC(CO)CS	4-mercapto-1-butanol~OCCCCS
C4H10OS2	2-mercaptoethyl ether~SCCOCCS~-80~217
C4H10S	diethyl sulfide~CCSCC~-104~92	methyl propyl sulfide~CCCSC~-113~96	1-butanethiol~CCCCS~-116~98	2-methyl-2-propanethiol~CC(C)(C)S~1~64	2-butanethiol~CCC(C)S~-165~84	isobutyl mercaptan~CC(C)CS~-145~88	isopropyl methyl sulfide~CSC(C)C~-101~85
C4H10S2	diethyl disulfide~CCSSCC~-101~154	methyl propyl disulfide~CCCSSC~-113~96	1,1-bis(methylthio)ethane~CSC(C)SC	2,5-dithiahexane~CSCCSC~~183	1,2-butanedithiol~CCC(S)CS	2,3-butanedithiol~CC(S)C(C)S	1,4-butanedithiol~SCCCCS~-54~196	1,3-butanedithiol~CC(S)CCS
C4H10S3	2-mercaptoethyl sulfide~SCCSCCS~-11	tris(methylthio)methane~CSC(SC)SC	ethyl trisulfide~CCSSSCC~-73~84	methyl propyl trisulfide~CCCSSSC	methyl isopropyl trisulfide~CSSSC(C)C
C4H10S4	diethyl tetrasulfide~CCSSSSCC
C4H10SSi	3,3-dimethyl-1,3-thiasiletane~C[Si]1(C)CSC1
C4H11N	isobutylamine~CC(C)CN~-86~69	sec-butylamine~CCC(C)N~-104~63	butylamine~CCCCN~-49~77	tert-butylamine~CC(C)(C)N~-67~44	diethylamine~CCNCC~-50~55	N,N-dimethylethylamine~CCN(C)C~-140~36	N-isopropylmethylamine~CNC(C)C~~53	N-methylpropylamine~CCCNC~~63
C4H11N3	diethyl-triazene~CCN=NNCC	N,N,N'-trimethylguanidine~CN=C(N)N(C)C
C4H11N5	metformin~CN(C)C(=N)N=C(N)N~200
C4H11NO	deanol~CN(C)CCO~-65~131	2-amino-1-methoxypropane~COCC(C)N~~97	2-amino-2-methyl-1-propanol~CC(C)(N)CO~26~164	2-amino-1-butanol~CCC(N)CO~-2~178	2-(ethylamino)ethanol~CCNCCO~-9~178	3-methoxypropylamine~COCCCN~-134~113	N,N-diethylhydroxylamine~CCN(O)CC~10~131	2-ethoxyethylamine~CCOCCN~~108	4-amino-1-butanol~NCCCCO~17~203	1-amino-2-butanol~CCC(O)CN~3~169	3-aminobutan-1-ol~CC(N)CCO~160	1-amino-2-methylpropan-2-ol~CC(C)(O)CN~~150	4-amino-2-butanol~CC(O)CCN	3-aminobutan-2-ol~CC(N)C(C)O
C4H11NO2	diethanolamine~OCCNCCO~28~268	2-(2-aminoethoxy)ethanol~NCCOCCO~-12~223	2-amino-2-methyl-1,3-propanediol~CC(N)(CO)CO~111~152	aminoacetaldehyde dimethyl acetal~COC(CN)OC~-78~138	2-aminobutane-1,3-diol~CC(O)C(N)CO	3-methylamino-1,2-propanediol~CNCC(O)CO
C4H11NO3	tromethamine~NC(CO)(CO)CO~170
C4H11NO4S	2-aminobutyl hydrogen sulfate~CCC(N)COS(=O)(=O)O~228	2-(ethylamino)ethyl hydrogen sulfate~CCNCCOS(=O)(=O)O~204
C4H11NOS	2-((2-aminoethyl)thio)ethanol~NCCSCCO
C4H11NS	captamine~CN(C)CCS	2-(ethylthio)ethylamine~CCSCCN	3-methylthiopropylamine~CSCCCN~~170
C4H11O3P	diethyl hydrogen phosphite~CCOP(O)OCC
C4H11O4P	diethyl phosphate~CCOP(=O)(O)OCC~180
C4H11P	tert-butylphosphine~CC(C)(C)P~-85~54	diethylphosphine~CCPCC~~85
C4H12N2	Putrescine~NCCCCN~22~156	N,N-dimethylethylenediamine~CN(C)CCN~180	N-methyl-1,3-propanediamine~CNCCCN~-72~138	N,N'-dimethylethylenediamine~CNCCNC~125	1,2-diethyldiazane~CCNNCC~~86	butane-2,3-diamine~CC(N)C(C)N	1,2-diamino-2-methylpropane~CC(C)(N)CN~120~131	N-ethylethylenediamine~CCNCCN~~129	tetramethylhydrazine~CN(C)N(C)C~-118~73	tert-butylhydrazine~CC(C)(C)NN~85~132	1,2-butanediamine~CCC(N)CN~~140	1,3-butanediamine~CC(N)CCN~~140	butylhydrazine~CCCCNN
C4H12N2O	2-aminoethyl ether~NCCOCCN~~184	2-(2-aminoethylamino)ethanol~NCCNCCO~-38~242
C4H12N2O2	1,1-diethanolhydrazine~NN(CCO)CCO	1,2-di(hydroxymethylamino)ethane~OCNCCNCO
C4H12N2S	lanthionamine~NCCSCCN~1~232
C4H12N2S2	cystamine~NCCSSCCN~136
C4H12N4	1,3,5,7-tetrazocane~C1NCNCNCN1	1,4,4-tetramethyl-2-tetrazene~CN(C)N=NN(C)C
C4H12N6	tetraformaltrisazine~C1NNCN2CNNCN12
C4H12O2Si	diethyl(dihydroxy)silane~CC[Si](O)(O)CC	dimethoxydimethylsilane~CO[Si](C)(C)OC~-80~82
C4H12O3SSi	(mercaptomethyl)trimethoxysilane~CO[Si](CS)(OC)OC
C4H12O3Si	methyltrimethoxysilane~CO[Si](C)(OC)OC~-78~102
C4H12O4Si	tetramethoxysilane~CO[Si](OC)(OC)OC~-1~120
C4H12OSi	trimethylsilylmethanol~C[Si](C)(C)CO~~122	methoxytrimethylsilane~CO[Si](C)(C)C~~58	ethyldimethylsilanol~CC[Si](C)(C)O
C4H12P2	tetramethyldiphosphane~CP(C)P(C)C~-2~120
C4H12SSi	trimethyl(methylthio)silane~CS[Si](C)(C)C~~112	trimethylsilylmethanethiol~C[Si](C)(C)CS
C4H12Si	diethylsilane~CC[SiH2]CC~-134~57	tetramethylsilane~C[Si](C)(C)C~-99~27
C4H13N3	diethylenetriamine~NCCNCCN~-39~206	2-hydrazino-N,N-dimethylethanamine~CN(C)CCNN
C4H13NSi	(trimethylsilyl)methylamine~C[Si](C)(C)CN~~94
C4H14O3Si2	tetramethyldisiloxanediol~C[Si](C)(O)O[Si](C)(C)O~66
C4H2	1,3-butadiyne~C#CC#C~-35~10
C4H2N2	fumaronitrile~N#CC=CC#N~96~186	2-methylidenepropanedinitrile~C=C(C#N)C#N~206
C4H2N2O4	alloxan~O=C1NC(=O)C(=O)C(=O)N1~256
C4H2N2S	4-cyanothiazole~N#CC1=CSC=N1~58	4-isothiazolecarbonitrile~N#CC1=CSN=C1
C4H2N2S2	vinylene ester~N#CSC=CSC#N
C4H2O2	diketocyclobutene~O=C1C=CC1=O
C4H2O3	maleic anhydride~O=C1C=CC(=O)O1~53~202	moniliformin~O=C1C=C(O)C1=O~148
C4H2O4	squaric acid~O=C1C(=O)C(O)=C1O~300	acetylenedicarboxylic acid~O=C(O)C#CC(=O)O~166
C4H3N	but-2-ynenitrile~CC#CC#N	cyanoallene~C=C=CC#N~115
C4H3N5O	8-azahypoxanthine~O=C1N=CN=C2NNN=C12~332
C4H3NO2	maleimide~O=C1C=CC(=O)N1~94
C4H3NO3	N-hydroxymaleimide~O=C1C=CC(=O)N1O~149	isoxazole-5-carboxylic acid~O=C(O)C1=CC=NO1~143
C4H3NOS	2-thiazolecarboxaldehyde~O=CC1=NC=CS1	isothiazole-5-carbaldehyde~O=CC1=CC=NS1
C4H3NS	2-propynyl thiocyanate~C#CCN=C=S
C4H4	1-buten-3-yne~C#CC=C~203	1,2,3-butatriene~C=C=C=C~299	cyclobutadiene~C1=CC=C1~150	methylenecyclopropene~C=C1C=C1
C4H4N2	succinonitrile~N#CCCC#N~58~266	pyrimidine~C1=CN=CN=C1~22~124	pyridazine~C1=CC=NN=C1~-8~208	pyrazine~C1=CN=CC=N1~52~116
C4H4N2O	imidazole-4-carboxaldehyde~O=CC1=CN=CN1~174	4-hydroxypyrimidine~O=C1C=CN=CN1~200	2-hydroxypyrimidine~O=C1N=CC=CN1~178	imidazole-2-carboxaldehyde~O=CC1=NC=CN1~204
C4H4N2O2	maleic hydrazide~O=C1C=CC(=O)NN1~307	Uracil~O=C1C=CNC(=O)N1~339	pyrazole-4-carboxylic acid~O=C(O)C1=CNN=C1~280	4,6-dihydroxypyrimidine~O=C1C=C(O)N=CN1	lenamycin~NC(=O)C#CC(N)=O~217
C4H4N2O2S	2-thiobarbituric acid~O=C1CC(=O)NC(=S)N1~245	4-methyl-1,2,3-thiadiazole-5-carboxylic acid~CC1=C(C(=O)O)SN=N1~176
C4H4N2O3	barbituric acid~O=C1CC(=O)NC(=O)N1~248	5-oxo-2-pyrazoline-3-carboxylic acid~O=C1CC(C(=O)O)=NN1	methylparabanic acid~CN1C(=O)NC(=O)C1=O~154
C4H4N2OS	2-thiouracil~O=C1C=CNC(=S)N1	4-thiouracil~O=C1NC=CC(=S)N1~290
C4H4N2S	2-mercaptopyrimidine~S=C1N=CC=CN1~230
C4H4N2S2	dithiouracil~S=C1C=CNC(=S)N1	1,2-diisothiocyanatoethane~S=C=NCCN=C=S~~144	ethylenedithiocyanate~N#CSCCSC#N~90
C4H4N2S3	hortocritt~S=C1SSC2=NCCN12~126
C4H4N4	3-amino-4-pyrazolecarbonitrile~N#CC1=C(N)NN=C1~173	diaminomaleonitrile~N#CC(N)=C(N)C#N~178
C4H4N4O	N-nitrosodiacetonitrile~N#CCN(CC#N)N=O~38
C4H4N6	8-azaadenine~NC1=NC=NC2=NNN=C12
C4H4O	Furan~C1=COC=C1~-86~31	3-butyn-2-one~C#CC(C)=O~~84	but-3-ynal~C#CCC=O	1,2-butadienone~CC=C=C=O	2-butynal~CC#CC=O~~107	1-buten-3-yn-2-ol~C#CC(=C)O	2-cyclobutene-1-one~O=C1C=CC1	ethynoxyethene~C#COC=C	2-methylcycloprop-2-en-1-one~CC1=CC1=O	cyclopropene-carboxaldehyde~O=CC1C=C1	buta-1,3-dien-1-one~C=CC=C=O	1,2-butadienal~C=C=CC=O	cyclopropylidenemethanone~O=C=C1CC1
C4H4O2	2(5H)-furanone~O=C1C=CCO1~4~86	diketene~C=C1CC(=O)O1~-6~127	methyl propiolate~C#CC(=O)OC~172	2(3H)-furanone~O=C1CC=CO1~48	2-butynoic acid~CC#CC(=O)O~78~203	malealdehyde~O=CC=CC=O~226	3-butynoic acid~C#CCC(=O)O~83	1,4-dioxin~C1=COC=CO1~~76	cyclobutane-1,3-dione~O=C1CC(=O)C1	1,2-cyclobutanedione~O=C1CCC1=O
C4H4O3	succinic anhydride~O=C1CCC(=O)O1~120~261	4-hydroxyfuran-2(5H)-one~O=C1C=C(O)CO1~140	oxolane-2,4-dione~O=C1COC(=O)C1~140
C4H4O3S	1,4-oxathiane-2,6-dione~O=C1CSCC(=O)O1
C4H4O4	fumaric acid~O=C(O)C=CC(=O)O~122~522	1,4-dioxane-2,5-dione~O=C1COC(=O)CO1~83	diglycolic anhydride~O=C1COCC(=O)O1~92~240	ethylene oxalate~O=C1OCCOC1=O
C4H4O5	oxalacetic acid~O=C(O)CC(=O)C(=O)O~161
C4H4O6	dihydroxymaleic acid~O=C(O)C(O)=C(O)C(=O)O~155
C4H4OS	thiophen-2-ol~OC1=CC=CS1	2-furanthiol~SC1=CC=CO1	2(5H)-thiophenone~O=C1C=CCS1
C4H4S	thiophene~C1=CSC=C1~-38~84
C4H4S2	2-thiophenethiol~SC1=CC=CS1~~171	3-thiophenethiol~SC1=CSC=C1~~171	1,4-dithiin~C1=CSC=CS1
C4H4S3	5-methyl-3H-1,2-dithiole-3-thione~CC1=CC(=S)SS1	4-methyldithiole-3-thione~CC1=CSSC1=S
C4H5N	crotononitrile~CC=CC#N~-51~120	methacrylonitrile~C=C(C)C#N~-36~90	pyrrole~C1=CNC=C1~-23~130	3-butenenitrile~C=CCC#N~-87~117	cyclopropanecarbonitrile~N#CC1CC1~~135
C4H5N3	iminodiacetonitrile~N#CCNCC#N~78	2-aminopyrimidine~NC1=NC=CC=N1~128~195	4-aminopyrimidine~NC1=NC=NC=C1~152	2-aminopyrazine~NC1=NC=CN=C1~117	4-methyl-1,2,3-triazine~CC1=NN=NC=C1	5-methyl-1,2,3-triazine~CC1=CN=NN=C1	5-methyl-1,2,4-triazine~CC1=NC=NN=C1	6-methyl-1,2,4-triazine~CC1=CN=CN=N1	3-methyl-1,2,4-triazine~CC1=NC=CN=N1
C4H5N3O	6-amino-4(3H)-pyrimidinone~NC1=CC(O)=NC=N1~264	1-acetyl-1,2,4-triazole~CC(=O)N1C=NC=N1	Cytosine~NC1=NC(=O)NC=C1
C4H5N3O2	6-aminouracil~NC1=CC(=O)NC(=O)N1~311	6-azathymine~CC1=NNC(=O)NC1=O~211	2-amino-4,6-dihydroxypyrimidine~NC1=NC(O)=CC(=O)N1	3-amino-1H-pyrazole-4-carboxylic acid~NC1=C(C(=O)O)C=NN1	5-aminouracil~NC1=CNC(=O)NC1=O	malonylguanidine~NC1=NC(=O)CC(=O)N1	cyanoacetylurea~N#CCC(=O)NC(N)=O~161	2-methyl-1,2,4-triazine-3,5-dione~CN1N=CC(=O)NC1=O
C4H5N3O3	uramil~NC1C(=O)NC(=O)NC1=O~400	1-nitroso-5,6-dihydrouracil~O=NN1CCC(=O)NC1=O
C4H5N3OS	6-aza-2-thiothymine~CC1=NNC(=S)NC1=O~218	4-amino-6-hydroxy-2-mercaptopyrimidine~NC1=CC(=O)NC(=S)N1	N-(1,3,4-thiadiazol-2-yl)acetamide~CC(=O)NC1=NN=CS1~350
C4H5N3S	2-thiocytosine~NC1=CC=NC(=S)N1~288
C4H5NO	2-hydroxy-3-butenenitrile~C=CC(O)C#N	3-methoxyacrylonitrile~COC=CC#N	allyl isocyanate~C=CCN=C=O~~88	3-formylpropiononitrile~N#CCCC=O~~77	3-methylisoxazole~CC1=NOC=C1~~118	5-methylisoxazole~CC1=CC=NO1~~123	4-methyloxazole~CC1=COC=N1~~88	2-methyl-3-oxopropanenitrile~CC(C#N)C=O
C4H5NO2	succinimide~O=C1CCC(=O)N1~125~296	hymexazol~CC1=CC(=O)NO1~86	methyl cyanoacetate~COC(=O)CC#N~-13~203	ethyl cyanoformate~CCOC(=O)C#N~~116	cyanomethyl acetate~CC(=O)OCC#N~~200	2-cyanopropanoic acid~CC(C#N)C(=O)O
C4H5NO2S	ethoxycarbonyl isothiocyanate~CCOC(=O)N=C=S	methyl 2-isothiocyanatoacetate~COC(=O)CN=C=S
C4H5NO3	N-hydroxysuccinimide~O=C1CCC(=O)N1O~96	ethoxycarbonyl isocyanate~CCOC(=O)N=C=O	4-amino-4-oxobut-2-enoic acid~NC(=O)C=CC(=O)O~172	3-methyl-2,5-oxazolidine-dione~CN1CC(=O)OC1=O
C4H5NOS	2-methyl-4-isothiazolin-3-one~CN1SC=CC1=O~50	monothiosuccinimide~O=C1CCC(=S)N1~110
C4H5NOS2	3-methylrhodanine~CN1C(=O)CSC1=S~195	3-hydroxy-4-methyl-2(3H)-thiazolethione~CC1=CSC(=S)N1O
C4H5NS	allyl isothiocyanate~C=CCN=C=S~-80~160	2-methylthiazole~CC1=NC=CS1~-25~129	4-methylthiazole~CC1=CSC=N1~134	isothiocyanatocyclopropane~S=C=NC1CC1	1-cyano-2,3-epithiopropane~N#CCC1CS1	3-methylisothiazole~CC1=NSC=C1	2-thiophenamine~NC1=CC=CS1~12	4-methylisothiazole~CC1=CSN=C1~~147	5-methyl-isothiazole~CC1=CC=NS1~~145	5-methylthiazole~CC1=CN=CS1~68~144
C4H5NS2	4-methyl-1,3-thiazole-2-thiol~CC1=CSC(=S)N1	3-methyl-1,3-thiazole-2-thione~CN1C=CSC1=S
C4H5P	1H-phosphole~C1=CPC=C1
C4H6	Butadiene~C=CC=C~-109~-4	1,2-butadiene~C=C=CC~-136~11	1-methylcyclopropene~CC1=CC1~76	1-butyne~C#CCC~-126~8	2-butyne~CC#CC~-32~27	methylenecyclopropane~C=C1CC1~-139~8	cyclobutene~C1=CCC1~20
C4H6N2	4-methylpyrazole~CC1=CNN=C1~17~206	4-methylimidazole~CC1=CN=CN1~56~263	1-methylimidazole~CN1C=CN=C1~-6~196	3-methylpyrazole~CC1=CC=NN1~36~204	2-methylimidazole~CC1=NC=CN1~146~267	1-methylpyrazole~CN1C=CC=N1~~127	3-aminocrotononitrile~CC(N)=CC#N	1-aminopyrrole~NN1C=CC=C1~78~174	3-iminobutanenitrile~CC(=N)CC#N~60
C4H6N2O	3-amino-5-methylisoxazole~CC1=CC(N)=NO1~62	3-methyl-2-pyrazolin-5-one~CC1=NNC(=O)C1~215	4-methyloxazol-2-amine~CC1=COC(N)=N1	5-amino-3-methylisoxazole~CC1=NOC(N)=C1~84	dimethylcarbamyl cyanide~CN(C)C(=O)C#N	N-nitroso-3-pyrroline~O=NN1CC=CC1	3,4-dimethyl-1,2,5-oxadiazole~CC1=NON=C1C	4-methyl-2-pyrazolin-5-one~CC1C=NNC1=O~226	N-(cyanomethyl)acetamide~CC(=O)NCC#N~80	2-methyl-2-nitroso-propanenitrile~CC(C)(C#N)N=O
C4H6N2O2	2,5-piperazinedione~O=C1CNC(=O)CN1~312	muscimol~NCC1=CC(=O)NO1~175	dihydrouracil~O=C1CCNC(=O)N1~276	5-methylhydantoin~CC1NC(=O)NC1=O~151	1-methylhydantoin~CN1CC(=O)NC1=O~156	3-cyanoalanine~N#CCC(N)C(=O)O~214	N-nitroso-3,6-dihydro-1,2-oxazin~O=NN1CC=CCO1	dimethyl cyanocarbonimidate~COC(=NC#N)OC~57~115	1-nitrosopyrrolidin-2-one~O=NN1CCCC1=O	3-methylimidazolidine-2,4-dione~CN1C(=O)CNC1=O	but-2-enediamide~NC(=O)C=CC(N)=O~267	5,5-dimethyl-1,3,4-oxadiazol-2-one~CC1(C)N=NC(=O)O1	3-(methylideneamino)-1,3-oxazolidin-2-one~C=NN1CCOC1=O	3-ethyl-4-hydroxy-1,2,5-oxadiazole~CCC1=NONC1=O
C4H6N2O2Si	dimethyldiisocyanatosilane~C[Si](C)(N=C=O)N=C=O~-31~135
C4H6N2O4	methyl (ne)-N-methoxycarbonyliminocarbamate~COC(=O)N=NC(=O)OC
C4H6N2OS	5-methyl-2-thiohydantoin~CC1NC(=S)NC1=O~158	tetrahydro-4-thioxo-1H-pyrimidin-2-one~O=C1NCCC(=S)N1~192
C4H6N2S	methimazole~CN1C=CNC1=S~146~280	2-amino-4-methylthiazole~CC1=CSC(N)=N1~46~232	2-amino-5-methylthiazole~CC1=CN=C(N)S1~96	2,5-dimethyl-1,3,4-thiadiazole~CC1=NN=C(C)S1~65~202	(thienyl)hydrazine~NNC1=CC=CS1	2-methyl-1H-pyrazole-5-thione~CN1C=CC(=S)N1	1-methyl-5-mercaptopyrazole~CN1NC=CC1=S
C4H6N2S2	dimethyl cyanodithioiminocarbonate~CSC(=NC#N)SC~50	3,5-dimethyl-1,3,4-thiadiazole-2-thione~CC1=NN(C)C(=S)S1
C4H6N2S2Si	dimethyldiisothiocyanatosilane~C[Si](C)(N=C=S)N=C=S~18~218
C4H6N2Si	dimethyldicyanosilane~C[Si](C)(C#N)C#N~84~168
C4H6N4	4,5-diaminopyrimidine~NC1=CN=CN=C1N~206	2,5-diaminopyrimidine~NC1=CN=C(N)N=C1	3,6-dimethyl-1,2,4,5-tetrazine~CC1=NN=C(C)N=N1~74
C4H6N4O	2,4-diamino-6-hydroxypyrimidine~NC1=CC(=O)N=C(N)N1~286	colahepat~NC(=O)C1=C(N)N=CN1~170
C4H6N4O2	glycoluril~O=C1NC2NC(=O)NC2N1~297	5,6-diaminouracil~NC1=C(N)C(=O)NC(=O)N1	methyl 5-amino-1H-1,2,4-triazole-3-carboxylate~COC(=O)C1=NC(N)=NN1~220
C4H6N4OS	4-hydrazino-2-thiouracil~NNC1=NC(=S)NC(=O)C1
C4H6N4S	4,6-diamino-2-mercaptopyrimidine~NC1=CC(N)=NC(=S)N1	4,5-diamino-6-mercaptopyrimidine~NC1=C(N)C(=S)N=CN1~257	4,5-diaminopyrimidine-2-thiol~NC1=C(N)NC(=S)N=C1	6-hydrazinyl-1H-pyrimidine-2-thione~NNC1=CC=NC(=S)N1
C4H6O	crotonaldehyde~CC=CC=O~-77~102	methyl vinyl ketone~C=CC(C)=O~-7~81	butadiene monoxide~C=CC1CO1~-135~68	vinyl ether~C=COC=C~-101~28	3-butyn-2-ol~C#CC(C)O~-2~106	methacrolein~C=C(C)C=O~-81~67	3-butyn-1-ol~C#CCCO~-63~129	ethoxyacetylene~C#COCC~~50	methyl propargyl ether~C#CCOC~228	2,3-dihydrofuran~C1=COCC1~265	2-butyn-1-ol~CC#CCO~-1~140	cyclopropanecarboxaldehyde~O=CC1CC1~~100	1-methoxypropa-1,2-diene~C=C=COC~~50	dimethylketene~CC(C)=C=O	2,5-dihydrofuran~C1=CCOC1~~66	cyclobutanone~O=C1CCC1~-51~99	2,3-butadien-1-ol~C=C=CCO	ethylketene~CCC=C=O	1,3-butadienol~C=CC=CO	3-butenal~C=CCC=O	1-methoxyprop-1-yne~CC#COC	1,3-butadiene-2-ol~C=CC(=C)O
C4H6O2	2,2'-bioxirane~C1OC1C1CO1~2~144	vinyl acetate~C=COC(C)=O~-100~73	methacrylic acid~C=C(C)C(=O)O~15~160	crotonic acid~CC=CC(=O)O~71~185	methyl acrylate~C=CC(=O)OC~-76~80	2,3-butanedione~CC(=O)C(C)=O~-1~88	2-butyne-1,4-diol~OCC#CCO~57~238	3-butenoic acid~C=CCC(=O)O~-35~169	cyclopropanecarboxylic acid~O=C(O)C1CC1~18~182	allyl formate~C=CCOC=O~~84	succinaldehyde~O=CCCC=O	acetoacetaldehyde~CC(=O)CC=O	1,4-dioxene~C1=COCCO1~~94	3,4-epoxytetrahydrofuran~C1OCC2OC12~~144	1-butyne-1,4-diol~OC#CCCO	4-methylene-1,3-dioxolane~C=C1COCO1	3,6-dihydro-1,2-dioxine~C1=CCOOC1	3-butyne-1,2-diol~C#CC(O)CO	4-methyl-1,3-dioxole~CC1=COCO1
C4H6O2S	acetyl sulfide~CC(=O)SC(C)=O~141	3-mercapto-4,5-dihydrofuran-2(3H)-one~O=C1OCCC1S
C4H6O2S4	dimexano~COC(=S)SSC(=S)OC~23
C4H6O3	2-ketobutyric acid~CCC(=O)C(=O)O~33	4-oxobutanoic acid~O=CCCC(=O)O~202	3-hydroxy-γ-butyrolactone~O=C1CC(O)CO1	propylene carbonate~CC1COC(=O)O1~-49~242	acetic anhydride~CC(=O)OC(C)=O~-73~140	acetoacetic acid~CC(=O)CC(=O)O~36	hydroxy-gamma-butyrolactone~O=C1OCCC1O	1,4-dioxan-2-one~O=C1COCCO1~27~213	methyl pyruvate~COC(=O)C(C)=O~-22~138	ethyl glyoxalate~CCOC(=O)C=O	1-hydroxy-1-cyclopropanecarboxylic acid~O=C(O)C1(O)CC1	2-hydroxy-3-butenoic acid~C=CC(O)C(=O)O
C4H6O3S	acetylthioacetic acid~CC(=O)SCC(=O)O
C4H6O4	succinic acid~O=C(O)CCC(=O)O~185~234	methylmalonic acid~CC(C(=O)O)C(=O)O~134	erythronolactone~O=C1OCC(O)C1O	ethanoyl ethaneperoxoate~CC(=O)OOC(C)=O~30	1,2-diformyloxyethane~O=COCCOC=O~~174	acetoxyacetic acid~CC(=O)OCC(=O)O~68	dimethyl oxalate~COC(=O)C(=O)OC~51~163	4-hydroxymethyl-1,3-dioxolan-2-one~O=C1OCC(CO)O1
C4H6O4S	thiodiacetic acid~O=C(O)CSCC(=O)O~129	mercaptosuccinic acid~O=C(O)CC(S)C(=O)O~149
C4H6O4S2	succimer~O=C(O)C(S)C(S)C(=O)O~168	dithiodiglycolic acid~O=C(O)CSSCC(=O)O~109
C4H6O5	malic acid~O=C(O)CC(O)C(=O)O~131	diglycolic acid~O=C(O)COCC(=O)O~148~269	dimethyl dicarbonate~COC(=O)OC(=O)OC~101	4-hydroperoxy-4-oxobutanoic acid~O=C(O)CCC(=O)OO	2-hydroxy-2-methylmalonic acid~CC(O)(C(=O)O)C(=O)O
C4H6O6	tartaric acid~O=C(O)C(O)C(O)C(=O)O~206
C4H6OS	tetrahydrothiophen-3-one~O=C1CCSC1~~175	gamma-thiobutyrolactone~O=C1CCCS1~138
C4H6S	divinyl sulfide~C=CSC=C~20~84	2,3-dihydrothiophene~C1=CSCC1~-110~112	2-ethenylthiirane~C=CC1CS1	2,3-dimethylthiirene~CC1=C(C)S1	2,5-dihydrothiophene~C1=CCSC1~-50~122
C4H6S2	3,4-dimethyl-1,2-dithiete~CC1=C(C)SS1
C4H6S3	1,3-dithiane-2-thione~S=C1SCCCS1
C4H6S4	dimethyl tetrathiooxalate~CSC(=S)C(=S)SC~72
C4H6Si	silole~C1=C[SiH2]C=C1
C4H7N	1-pyrroline~C1=NCCC1~99	isobutyronitrile~CC(C)C#N~-71~102	N-methylpropargylamine~C#CCNC~~83	3-pyrroline~C1=CCNC1~~90	butyronitrile~CCCC#N~-112~118	1-ethenylaziridine~C=CN1CC1~~54	N-methylprop-1-yn-1-amine~CC#CNC
C4H7N3	3-amino-5-methylpyrazole~CC1=CC(N)=NN1~94	1-methyl-1H-pyrazol-5-ylamine~CN1N=CC=C1N~72	1-methyl-1H-pyrazol-3-amine~CN1C=CC(N)=N1	3,5-dimethyl-4H-1,2,4-triazole~CC1=NNC(C)=N1~~259	1-ethyl-1,2,4-triazole~CCN1C=NC=N1
C4H7N3O	creatinine~CN1CC(=O)N=C1N~300	mnpn~CN(CCC#N)N=O	1-cyano-2-ethylpseudourea~CCOC(N)=NC#N~119	3,4-dimethyl-1H-1,2,4-triazol-5-one~CC1=NNC(=O)N1C	2,5-dimethyl-1H-1,2,4-triazol-3-one~CC1=NC(=O)N(C)N1~152	4-hydroxy-3,5-dimethyl-1,2,4-triazole~CC1=NN=C(C)N1O
C4H7N3O2	N-allyl-N-nitrosourea~C=CCN(N=O)C(N)=O~79	propylenenitrosourea~O=NN1CCCNC1=O	3-methoxy-4-methyl-1H-1,2,4-triazol-5-one~COC1=NNC(=O)N1C	4-ethyl-1,2,4-triazolidine-3,5-dione~CCN1C(=O)NNC1=O~196	2-oxoimidazolidine-1-carboxamide~NC(=O)N1CCNC1=O
C4H7N3O2S	(1,3,4-thiadiazol-2-ylimino)dimethanol~OCN(CO)C1=NN=CS1
C4H7N3O3	N'-acetyl-methylnitrosourea~CC(=O)NC(=O)N(C)N=O	2-oxopropylnitrosourea~CC(=O)CN(N=O)C(N)=O
C4H7N3S	2-amino-5-ethyl-1,3,4-thiadiazole~CCC1=NN=C(N)S1~201	N-ethyl-1,3,4-thiadiazol-2-amine~CCNC1=NN=CS1	1-methyl-4-methylthio-1H-1,2,3-triazole~CSC1=CN(C)N=N1	2,3-dimethyl-1,2,3-triazole-4-thione~CN1N=CC(=S)N1C	1-methyl-5-methylthiotriazole~CSC1=CN=NN1C
C4H7N3S2	2-amino-5-(ethylthio)-1,3,4-thiadiazole~CCSC1=NN=C(N)S1~136
C4H7N5	2,4,6-triaminopyrimidine~NC1=CC(N)=NC(N)=N1~250
C4H7N5O	6-hydroxy-2,4,5-triaminopyrimidine~NC1=NC(=O)C(N)=C(N)N1~242
C4H7NO	2-pyrrolidinone~O=C1CCCN1~26~251	acetone cyanohydrin~CC(C)(O)C#N~-19~180	methacrylamide~C=C(C)C(N)=O~112	3-methoxypropionitrile~COCCC#N~-63~165	acetylethylenimine~CC(=O)N1CC1~161	crotonamide~CC=CC(N)=O~160	propyl isocyanate~CCCN=C=O~~85	2-methyloxazoline~CC1=NCCO1~~111	cyclopropanecarboxamide~NC(=O)C1CC1~224	N-methylacrylamide~C=CC(=O)NC~104	N-vinylacetamide~C=CNC(C)=O~53~108	isopropyl isocyanate~CC(C)N=C=O~216	2-methoxypropanenitrile~COC(C)C#N	ethoxyacetonitrile~CCOCC#N	1-methylazetidin-2-one~CN1CCC1=O
C4H7NO2	1-aminocyclopropanecarboxylic acid~NC1(C(=O)O)CC1~200	N-(hydroxymethyl)acrylamide~C=CC(=O)NCO~76	azetidine-2-carboxylic acid~O=C(O)C1CCN1~212	azetidine-3-carboxylic acid~O=C(O)C1CNC1	3-methyl-1,3-oxazolidin-2-one~CN1CCOC1=O~29	diacetamide~CC(=O)NC(C)=O~79~224	allyl carbamate~C=CCOC(N)=O~20	acetoacetamide~CC(=O)CC(N)=O~48	5-methyl-2-oxazolidinone~CC1CNC(=O)O1~21	diacetyl monoxime~CC(=O)C(C)=NO~77~186	4-methyl-2-oxazolidinone~CC1COC(=O)N1	but-3-enyl nitrite~C=CCCON=O	1,3-oxazinan-2-one~O=C1NCCCO1
C4H7NO2S	timonacic~O=C(O)C1CSCN1~196	ethyl thiooxamate~CCOC(=O)C(N)=S~59	thiazolidine-2-carboxylic acid~O=C(O)C1NCCS1
C4H7NO3	N-acetylglycine~CC(=O)NCC(=O)O~206	ethyl oxamate~CCOC(=O)C(N)=O~114	succinamic acid~NC(=O)CCC(=O)O~208
C4H7NO3S	methyl N-methoxycarbothioylcarbamate~COC(=O)NC(=S)OC~44
C4H7NO4	aspartic acid~NC(CC(=O)O)C(=O)O~270	iminodiacetic acid~O=C(O)CNCC(=O)O~248	4-amino-2-hydroxy-4-oxobutanoic acid~NC(=O)CC(O)C(=O)O~148
C4H7NOS	2-methoxyethyl isothiocyanate~COCCN=C=S
C4H7NS	propyl isothiocyanate~CCCN=C=S~~153	isopropyl isothiocyanate~CC(C)N=C=S~169	2-methyl-2-thiazoline~CC1=NCCS1~-101~145	pyrrolidine-2-thione~S=C1CCCN1~116	isopropyl thiocyanate~CC(C)SC#N
C4H7NS2	2-(methylthio)-2-thiazoline~CSC1=NCCS1~~217	3-methyl-2-thiazolidinethione~CN1CCSC1=S~68
C4H7P	buta-2,3-dien-2-ylphosphane~C=C=C(C)P
C4H8	2-Butene~CC=CC~-106~1	1-Butene~C=CCC~-185~-6	Isobutene~C=C(C)C~-141~-7	Cyclobutane~C1CCC1~-91~12	methylcyclopropane~CC1CC1~-177~1
C4H8N2	3-(methylamino)propanenitrile~CNCCC#N~50	2-amino-2-methylpropanenitrile~CC(C)(N)C#N	(dimethylamino)acetonitrile~CN(C)CC#N~136	lysidine~CC1=NCCN1~107~196	acetaldazine~CC=NN=CC~~86	2-cyanopropylamine~CC(C#N)CN	3-aminobutanenitrile~CC(N)CC#N	2-(ethylamino)acetonitrile~CCNCC#N	2-butyne-1,4-diamine~NCC#CCN	1,4,5,6-tetrahydropyrimidine~C1=NCCCN1	1,1'-biaziridine~C1CN1N1CC1	3-propyldiazirine~CCCC1=NN1
C4H8N2O	piperazinone~OC1=NCCNC1~136	propyleneurea~O=C1NCCCN1~266	gyromitrin~CC=NN(C)C=O~~143	allylurea~C=CCNC(N)=O~85	N-nitrosopyrrolidine~O=NN1CCCC1~~214	ethylvinylnitrosamine~C=CN(CC)N=O	allylmethylnitrosamine~C=CCN(C)N=O	1-methylimidazolidin-2-one~CN1CCNC1=O~68	cyclopropanecarbohydrazide~NNC(=O)C1CC1~98	3-aminocrotonamide~CC(N)=CC(N)=O~100	4-methylimidazolidin-2-one~CC1CNC(=O)N1~194	N-methylethyleneurea~CNC(=O)N1CC1
C4H8N2O2	N,N'-diacetylhydrazine~CC(=O)NNC(C)=O~138	dimethylglyoxime~CC(N=O)=C(C)NO~246~272	N,N'-dimethyloxamide~CNC(=O)C(=O)NC~217	2-nitroso-1,2-oxazinane~O=NN1CCCCO1	N-nitrosomorpholine~O=NN1CCOCC1~29~225	1-acetyl-3-methylurea~CNC(=O)NC(C)=O~180~311	2-acetamidoacetamide~CC(=O)NCC(N)=O~142	3-nitrosotetrahydro-1,3-oxazine~O=NN1CCCOC1	(2-oxopropyl)methylnitrosamine~CC(=O)CN(C)N=O	succinamide~NC(=O)CCC(N)=O~263~432	N-methyl-N-nitrosopropanamide~CCC(=O)N(C)N=O	1-nitrosopyrrolidin-3-ol~O=NN1CCC(O)C1	propionylurea~CCC(=O)NC(N)=O~210	N-nitroso-5-methyl-1,3-oxazolidine~CC1CN(N=O)CO1	2-methyl-3-nitroso-1,3-oxazolidine~CC1OCCN1N=O	N-(1-formamidoethyl)methanamide~CC(NC=O)NC=O
C4H8N2O2S	2,2'-thiodiacetamide~NC(=O)CSCC(N)=O~148	3-(amidinothio)propionic acid~N=C(N)SCCC(=O)O~184	methyl (1z)-N-carbamoyloxyethanimidothioate~CSC(C)=NOC(N)=O~102
C4H8N2O2S2	N,N'-bis(mercaptoacetyl) hydrazine~O=C(CS)NNC(=O)CS
C4H8N2O3	asparagine~NC(=O)CC(N)C(=O)O~235	glycylglycine~NCC(=O)NCC(=O)O~220	N-nitroso-N-methylurethane~CCOC(=O)N(C)N=O	methyl(acetoxymethyl)nitrosamine~CC(=O)OCN(C)N=O	N-methyl-N-nitroso-beta-alanine~CN(CCC(=O)O)N=O	ethyl allophanate~CCOC(=O)NC(N)=O~196	methyl N-(iminomethoxymethyl)carbamate~COC(=N)N=C(O)OC~44	aminoacetic anhydride~NCC(=O)OC(=O)CN
C4H8N2O4	tartaramide~NC(=O)C(O)C(O)C(N)=O~192	2,2'-hydrazine-1,1-diyldiacetic acid~NN(CC(=O)O)CC(=O)O	dimethyl hydrazine-1,2-dicarboxylate~COC(=O)NNC(=O)OC
C4H8N2OS	4-nitrosothiomorpholine~O=NN1CCSCC1~36	2-methyl-3-nitroso-1,3-thiazolidine~CC1SCCN1N=O	N',N'-dimethyl-2-thiooxamide~CN(C)C(=S)C(N)=O	N,N-dimethyl-2-thiooxamide~CN(C)C(=O)C(N)=S
C4H8N2S	allylthiourea~C=CCNC(N)=S~77	propylenethiourea~S=C1NCCCN1~211	3-methyl-1,3-thiazolidin-2-imine~CN1CCSC1=N	1-methylimidazolidine-2-thione~CN1CCNC1=S	4-methylimidazolidine-2-thione~CC1CNC(=S)N1~103
C4H8N2S2	N,N'-dimethyldithiooxamide~CNC(=S)C(=S)NC~141
C4H8N2S4	nabam~S=C(S)NCCNC(=S)S
C4H8N4	4-amino-3,5-dimethyl-1,2,4-triazole~CC1=NN=C(C)N1N~196	1-ethyl-1,2,4-triazol-3-amine~CCN1C=NC(N)=N1	4-ethyl-1,2,4-triazol-3-amine~CCN1C=NN=C1N	1-ethyl-1H-1,2,4-triazol-5-amine~CCN1N=CN=C1N	3,6-dimethyl-3,6-dihydro-1,2,4,5-tetrazine~CC1N=NC(C)N=N1
C4H8N4O2	dinitrosopiperazine~O=NN1CCN(N=O)CC1~156	di(N-nitroso)-perhydropyrimidine~O=NN1CCCN(N=O)C1
C4H8N4S	3-amino-1-methyl-5-methylthio-1,2,4-triazole~CSC1=NC(N)=NN1C
C4H8O	Butanone~CCC(C)=O~-87~80	Tetrahydrofuran~C1CCOC1~-108~66	1,2-epoxybutane~CCC1CO1~-150~63	ethyl vinyl ether~C=COCC~-116~36	isobutyraldehyde~CC(C)C=O~-72~64	butyraldehyde~CCCC=O~-97~75	isobutylene oxide~CC1(C)CO1~-66~51	cyclopropylmethanol~OCC1CC1~~124	3-buten-2-ol~C=CC(C)O~59~97	2,3-dimethyloxirane~CC1OC1C~-85~71	3-buten-1-ol~C=CCCO~~112	2-methoxypropene~C=C(C)OC~~36	2-buten-1-ol~CC=CCO~~123	methallyl alcohol~C=C(C)CO~114~114	2-methyloxetane~CC1CCO1~60	cyclopropyl methyl ether~COC1CC1~-110~45	allyl methyl ether~C=CCOC~~46	1-methoxy-1-propene~CC=COC~~46	cyclobutanol~OC1CCC1~262	buten-2-ol~C=C(O)CC	2-buten-2-ol~CC=C(C)O	1-buten-1-ol~CCC=CO
C4H8O2	1,4-dioxane~C1COCCO1~12~101	isobutyric acid~CC(C)C(=O)O~-46~154	Ethyl acetate~CCOC(C)=O~-84~77	acetoin~CC(=O)C(C)O~15~148	2-butene-1,4-diol~OCC=CCO~11~235	Butyric acid~CCCC(=O)O~-5~164	3-hydroxybutanal~CC(O)CC=O	3-hydroxytetrahydrofuran~OC1CCOC1~~181	2-(vinyloxy)ethanol~C=COCCO~~139	glycidyl methyl ether~COCC1CO1~~111	4-hydroxy-2-butanone~CC(=O)CCO~121~182	2-methyl-1,3-dioxolane~CC1OCCO1~~81	methyl propionate~CCC(=O)OC~-87~79	isopropyl formate~CC(C)OC=O~-80~68	propyl formate~CCCOC=O~-93~81	3-butene-1,2-diol~C=CC(O)CO~~196	1,3-dioxane~C1COCOC1~-45~105	methoxyacetone~COCC(C)=O~~110	2-methylene-1,3-propanediol~C=C(CO)CO	1-hydroxy-2-butanone~CCC(=O)CO~~160	(2-methyloxiranyl)methanol~CC1(CO)CO1	4-hydroxybutanal~O=CCCCO	1,1-dimethoxyethene~C=C(OC)OC~94	3-methoxypropanal~COCCC=O	1,2-dioxane~C1CCOOC1	ethoxyacetaldehyde~CCOCC=O	4-methyl-1,3-dioxolane~CC1COCO1~~84	butene-1,4-diol~OC=CCCO
C4H8O2S	methyl 3-mercaptopropionate~COC(=O)CCS~38~166	ethyl thioglycolate~CCOC(=O)CS~-80~157	3-(methylthio)propionic acid~CSCCC(=O)O~21	(ethylthio)acetic acid~CCSCC(=O)O~-8	4-mercaptobutyric acid~O=C(O)CCCS~109	methyl (methylthio)acetate~COC(=O)CSC	2-mercaptoisobutyric acid~CC(C)(S)C(=O)O~47	methyl 2-mercaptopropionate~COC(=O)C(C)S	2-mercaptoethyl acetate~CC(=O)OCCS
C4H8O2S2	dithiane diol~OC1CSSCC1O	1,4-dithiane-2,5-diol~OC1CSC(O)CS1~140
C4H8O3	2-hydroxyisobutyric acid~CC(C)(O)C(=O)O~80~212	3-hydroxybutyric acid~CC(O)CC(=O)O~46	2-hydroxybutyric acid~CCC(O)C(=O)O	3-hydroxyisobutyric acid~CC(CO)C(=O)O	methyl lactate~COC(=O)C(C)O~-66~144	2-hydroxyethyl acetate~CC(=O)OCCO~~188	2,2-dimethoxyacetaldehyde~COC(C=O)OC	ethyl glycolate~CCOC(=O)CO~~156	(1,2-dihydroxyethyl)oxirane~OCC(O)C1CO1	ethoxyacetic acid~CCOCC(=O)O~~206	methyl methoxyacetate~COCC(=O)OC~~131	1,3-dioxolane-4-methanol~OCC1COCO1	tetrahydrofuran-3,4-diol~OC1COCC1O~37	methyl 3-hydroxypropanoate~COC(=O)CCO~~181	ethyl methyl carbonate~CCOC(=O)OC~-14~108	2-methoxypropanoic acid~COC(C)C(=O)O	1,3-dioxan-5-ol~OC1COCOC1~~194	3-methoxypropanoic acid~COCCC(=O)O	2-methoxy-1,3-dioxolane~COC1OCCO1~~130	methoxymethyl acetate~COCOC(C)=O~160	1,3,5-trioxepane~C1COCOCO1	3-hydroxy-2-(hydroxymethyl)propanal~O=CC(CO)CO	2-methoxy ethyl formate~COCCOC=O	2-tetrahydrofuryl hydroperoxide~OOC1CCCO1
C4H8O3S	1,3-butylene sulphite~CC1CCOS(=O)O1~5~185
C4H8O4	2,4-dihydroxybutanoic acid~O=C(O)C(O)CCO~168	threose~O=CC(O)C(O)CO~162	1,3,4-trihydroxybutan-2-one~O=C(CO)C(O)CO	1,4-dioxane-2,3-diol~OC1OCCOC1O~115	methyl 2-hydroxy-2-methoxyacetate~COC(=O)C(O)OC~~118	methyl 2,3-dihydroxypropanoate~COC(=O)C(O)CO	1,3,5,7-tetroxocane~C1OCOCOCO1~112~170
C4H8OS	methional~CSCCC=O~-75~165	ethyl thioacetate~CCSC(C)=O~~114	1-methylthio-2-propanone~CSCC(C)=O~~153	2,3-epithiopropyl methyl ether~COCC1CS1~~334	3-mercapto-2-butanone~CC(=O)C(C)S	1,4-oxathiane~C1CSCCO1~-22~149	2-hydroxyethyl vinyl sulfide~C=CSCCO~~158	o-ethyl ethanethioate~CCOC(C)=S	2-methyl-1,3-oxathiolane~CC1OCCS1
C4H8OS2	1,4,5-oxadithiepane~C1CSSCCO1
C4H8S	tetrahydrothiophene~C1CCSC1~-96~121	ethyl vinyl sulfide~C=CSCC~~92	allyl methyl sulfide~C=CCSC~~94	2,2-dimethylthiirane~CC1(C)CS1	2,3-dimethylthiirane~CC1SC1C~~98	2-methylthietane~CC1CCS1	2-ethylthiirane~CCC1CS1
C4H8S2	methyl allyl disulfide~C=CCSSC	1,4-dithiane~C1CSCCS1~111~200	dithiane~C1CCSSC1~32	ethyl dithioacetate~CCSC(C)=S~~130	ketene dimethyl thioacetal~C=C(SC)SC	1,3-dithiane~C1CSCSC1~54	methyldithio-1-propene~CC=CSSC	2-methyl-1,3-dithiolane~CC1SCCS1	4-methyl-1,3-dithiolane~CC1CSCS1	1,2-dimethylthioethene~CSC=CSC
C4H8S3	allyl methyl trisulfide~C=CCSSSC~~29	3-methyl-1,2,4-trithiane~CC1SCCSS1	3,5-dimethyl-1,2,4-trithiolane~CC1SSC(C)S1	1,2,5-trithiepane~C1CSSCCS1
C4H8S4	1,3,5,7-tetrathiocane~C1SCSCSCS1
C4H8Si	1,1-dimethylsilirene~C[Si]1(C)C=C1
C4H9N	pyrrolidine~C1CCNC1~-58~87	cyclopropylmethylamine~NCC1CC1~~84	N-allylmethylamine~C=CCNC~~64	2-ethylaziridine~CCC1CN1~~88	cyclobutylamine~NC1CCC1~134	2-methylallylamine~C=C(C)CN~~77	N-ethylethanimine~CC=NCC	1-methylazetidine~CN1CCC1	2,2-dimethylaziridine~CC1(C)CN1~~70	N-methylpropan-2-imine~CN=C(C)C
C4H9N3O	acetone semicarbazone~CC(C)=NNC(N)=O~187	N-nitrosopiperazine~O=NN1CCNCC1
C4H9N3O2	β-guanidinopropionic acid~N=C(N)NCCC(=O)O~210	creatine~CN(CC(=O)O)C(=N)N~303	n-propyl-N-nitrosourea~CCCN(N=O)C(N)=O	N-nitrosotrimethylurea~CN(C)C(=O)N(C)N=O	nitrosoisopropylurea~CC(C)N(N=O)C(N)=O	N-amidinoalanine~CC(N=C(N)N)C(=O)O~216	1-nitroso-1-ethyl-3-methylurea~CCN(N=O)C(=O)NC	1-nitroso-1-methyl-3-ethylurea~CCNC(=O)N(C)N=O	N-methyl-N-acetylaminomethylnitrosamine~CC(=O)NCN(C)N=O
C4H9N3O3	albizziin~NC(=O)NCC(N)C(=O)O~214	nitrosoisopropanolurea~CC(O)CN(N=O)C(N)=O	1-(3-hydroxypropyl)-1-nitrosourea~NC(=O)N(CCCO)N=O	1-nitrosomethoxyethylurea~COCCN(N=O)C(N)=O
C4H9N3OS	N-(ethylcarbamothioylamino)methanamide~CCNC(=S)NNC=O
C4H9N3S	4-allylthiosemicarbazide~C=CCNC(=S)NN~124	triazinthion~CN1CNC(=S)NC1~178	acetone thiosemicarbazone~CC(C)=NNC(N)=S~176
C4H9NO	morpholine~C1COCCN1~-5~128	methyl ethyl ketoxime~CCC(C)=NO~-29~152	N,N-dimethylacetamide~CC(=O)N(C)C~-19~166	1-aziridineethanol~OCCN1CC1~~168	3-hydroxypyrrolidine~OC1CCNC1	butyramide~CCCC(N)=O~116~232	ethyl ethanimidate~CCOC(C)=N~~94	tert-nitrosobutane~CC(C)(C)N=O~29~50	N-ethylacetamide~CCNC(C)=O~80~205	N-methylpropionamide~CCC(=O)NC~-31~207	isobutyramide~CC(C)C(N)=O~127~217	butyraldoxime~CCCC=NO~-29~152	n-propylformamide~CCCNC=O	isobutyraldehyde oxime~CC(C)C=NO~~142	1,2-oxazinane~C1CCONC1	3-methyl-1,3-oxazolidine~CN1CCOC1~~98	N-methoxypropan-2-imine~CON=C(C)C	2-methyl-1,2-oxazolidine~CN1CCCO1	methyl N-methylethanimidate~CN=C(C)OC
C4H9NO2	4-aminobutyric acid~NCCCC(=O)O~203	2-aminobutyric acid~CCC(N)C(=O)O~275	2-aminoisobutyric acid~CC(C)(N)C(=O)O~335	3-aminoisobutyric acid~CC(CN)C(=O)O~185	2-hydroxy-2-methylpropanamide~CC(C)(O)C(=N)O~94	3-aminobutanoic acid~CC(N)CC(=O)O~193	N,N-dimethylglycine~CN(C)CC(=O)O~186	N-(2-hydroxyethyl)acetamide~CC(=O)NCCO~64	ethyl methylcarbamate~CCOC(=O)NC~~169	tert-butyl nitrite~CC(C)(C)ON=O~~64	isobutyl nitrite~CC(C)CON=O~~68	N-methyl-l-alanine~CNC(C)C(=O)O~316	4-hydroxybutyramide~NC(=O)CCCO~52	butyl nitrite~CCCCON=O~~78	ethyl glycinate~CCOC(=O)CN~96~149	isopropyl carbamate~CC(C)OC(N)=O~93~183	ethyl acetohydroximate~CCOC(C)=NO~26	propyl carbamate~CCCOC(N)=O~60~196	sec-butyl nitrite~CCC(C)ON=O~~65	methyl dimethylcarbamate~COC(=O)N(C)C	2-methoxypropionamide~COC(C)C(N)=O	2-ethoxyacetamide~CCOCC(N)=O
C4H9NO2S	homocysteine~NC(CCS)C(=O)O~232	methyl-l-cysteine~CSCC(N)C(=O)O~248
C4H9NO3	threonine~CC(O)C(N)C(=O)O~256	4-amino-3-hydroxybutyric acid~NCC(O)CC(=O)O~218	homoserine~NC(CCO)C(=O)O~203	2-methyl-l-serine~CC(N)(CO)C(=O)O	4-amino-2-hydroxybutyric acid~NCCC(O)C(=O)O	3-amino-4-hydroxybutyric acid~NC(CO)CC(=O)O~216	o-methylserine~COCC(N)C(=O)O	2-methoxyethyl carbamate~COCCOC(N)=O~47	2-(2-hydroxyethoxy)acetamide~NC(=O)COCCO	2-aminoethyl glycolate~NCCOC(=O)CO
C4H9NO4	methyl dimethylolcarbamate~COC(=O)N(CO)CO	2-hydroxyethyl(hydroxymethyl)carbamate~O=C(NCO)OCCO
C4H9NOS	N-acetylcysteamine~CC(=O)NCCS~86
C4H9NOSi	isocyanatotrimethylsilane~C[Si](C)(C)N=C=O~12~91
C4H9NS	thiomorpholine~C1CSCCN1~172~175	N,N-dimethylethanethioamide~CC(=S)N(C)C~74	2-methylthiazolidine~CC1NCCS1
C4H9NS2	cystogon~CSC(=S)N(C)C~118~193	5-methyl-1,3,5-dithiazinane~CN1CSCSC1~65~185	dimethyl methyldithioimidocarbonate~CN=C(SC)SC	methyl ethyldithiocarbamate~CCNC(=S)SC
C4H9NSSi	trimethylsilyl isothiocyanate~C[Si](C)(C)N=C=S~-33~144
C4H9NSi	trimethylsilyl cyanide~C[Si](C)(C)C#N~12~118
C4H9O3P	2-methoxy-1,3,2-dioxaphosphinane~COP1OCCCO1
C4H9O4P	2-(1,3,2-dioxaphospholan-2-yloxy)ethanol~OCCOP1OCCO1~50
C4HN5O	4-oxo-4H-imidazo(4,5-d)-v-triazine~O=C1N=NN=C2N=CN=C12
C4N2	2-butynedinitrile~N#CC#CC#N~20~76
C4N2O	dicyanoketene~N#CC(=C=O)C#N
C4N2S	dicyanothioketene~N#CC(=C=S)C#N
C4O2	buta-1,2,3-triene-1,4-dione~O=C=C=C=C=O
C4S2	1,2,3-butatriene-1,4-dithione~S=C=C=C=C=S
C5Cl2FH2N	3,5-dichloro-2-fluoropyridine~FC1=C(Cl)C=C(Cl)C=N1~38~174
C5Cl2H10	2,2-dimethyl-1,3-dichloropropane~CC(C)(CCl)CCl	1,5-dichloropentane~ClCCCCCCl~-73~183	2,4-dichloropentane~CC(Cl)CC(C)Cl~~142	1,3-dichloro-3-methylbutane~CC(C)(Cl)CCCl~~147	amylene dichloride~CC(Cl)C(C)(C)Cl~~129	2,2-dichloro-3-methylbutane~CC(C)C(C)(Cl)Cl	1,2-dichloro-2-methylbutane~CCC(C)(Cl)CCl~~106	1,1-dichloro-2-methylbutane~CCC(C)C(Cl)Cl	1,4-dichloropentane~CC(Cl)CCCCl~~162	1,1-dichloropentane~CCCCC(Cl)Cl	1,3-dichloro-2-methylbutane~CC(Cl)C(C)CCl	1,1-dichloro-2,2-dimethylpropane~CC(C)(C)C(Cl)Cl	1,2-dichloropentane~CCCC(Cl)CCl~~148	2,3-dichloropentane~CCC(Cl)C(C)Cl~-77~143	1,2-dichloro-3-methylbutane~CC(C)C(Cl)CCl~~144	1,1-dichloro-3-methylbutane~CC(C)CC(Cl)Cl~~129	2,2-dichloropentane~CCCC(C)(Cl)Cl~~129	3,3-dichloropentane~CCC(Cl)(Cl)CC~~131	1,4-dichloro-2-methylbutane~CC(CCl)CCCl~~168	1,3-dichloropentane~CCC(Cl)CCCl
C5Cl2H10O	2,2-bis(chloromethyl)-1-propanol~CC(CO)(CCl)CCl
C5Cl2H10O2	bis(2-chloroethoxy)methane~ClCCOCOCCCl~-32~216	loprodiol~OCC(CO)(CCl)CCl~83~159	2,2-dichloro-1,5-pentanediol~OCCCC(Cl)(Cl)CO
C5Cl2H10O2Si	2-acetoxyethyl methyl dichlorosilane~CC(=O)OCC[Si](C)(Cl)Cl
C5Cl2H10S	1-chloro-3-((2-chloroethyl)thio)propane~ClCCCSCCCl
C5Cl2H10S2	bis(2-chloroethylthio)methane~ClCCSCSCCCl
C5Cl2H10Si	1,1-dichlorosilinane~Cl[Si]1(Cl)CCCCC1~~170
C5Cl2H12Si	chloro(3-chloropropyl)dimethylsilane~C[Si](C)(Cl)CCCCl~~179	tert-butyl(dichloro)methylsilane~CC(C)(C)[Si](C)(Cl)Cl~89~131
C5Cl2H2O2S	2,5-dichloro-3-thiophenecarboxylic acid~O=C(O)C1=C(Cl)SC(Cl)=C1~147
C5Cl2H3N	2,4-dichloropyridine~ClC1=CC(Cl)=NC=C1~0~184	2,3-dichloropyridine~ClC1=CC=CN=C1Cl~66	2,6-dichloropyridine~ClC1=CC=CC(Cl)=N1~87~211	2,5-dichloropyridine~ClC1=CN=C(Cl)C=C1~60	3,5-dichloropyridine~ClC1=CN=CC(Cl)=C1~66
C5Cl2H3NO	3,5-dichloro-4(1H)-pyridinone~O=C1C(Cl)=CNC=C1Cl~323	3,5-dichloropyridin-2-ol~O=C1NC=C(Cl)C=C1Cl~178
C5Cl2H3NO2	2,3-dichloro-N-methylmaleimide~CN1C(=O)C(Cl)=C(Cl)C1=O~85	3-chloro-4-(chloromethyl)pyrrole-2,5-dione~O=C1NC(=O)C(CCl)=C1Cl
C5Cl2H4N2	4-amino-3,5-dichloropyridine~N=C1C(Cl)=CNC=C1Cl~161	3-amino-2,6-dichloropyridine~NC1=C(Cl)N=C(Cl)C=C1~119	4-amino-2,6-dichloropyridine~NC1=CC(Cl)=NC(Cl)=C1~174	2,4-dichloro-5-methylpyrimidine~CC1=C(Cl)N=C(Cl)N=C1~26~235	2-amino-3,5-dichloropyridine~NC1=C(Cl)C=C(Cl)C=N1~86	3,6-dichloro-4-methylpyridazine~CC1=C(Cl)N=NC(Cl)=C1~92	2,4-dichloro-6-methylpyrimidine~CC1=CC(Cl)=NC(Cl)=N1~46~219
C5Cl2H4N2O	4,5-dichloro-2-methylpyridazin-3(2H)-one~CN1N=CC(Cl)=C(Cl)C1=O~90
C5Cl2H4N2S	4,6-dichloro-2-(methylthio)pyrimidine~CSC1=NC(Cl)=CC(Cl)=N1~40
C5Cl2H4O2	itaconyl chloride~C=C(CC(=O)Cl)C(=O)Cl
C5Cl2H4O3	2-chloro-3-(chloromethyl)-4-oxobutenoic acid~O=CC(CCl)=C(Cl)C(=O)O
C5Cl2H4S	2-chloro-5-(chloromethyl)thiophene~ClCC1=CC=C(Cl)S1
C5Cl2H6	4,4-dichlorocyclopentene~ClC1(Cl)CC=CC1
C5Cl2H6O2	glutaryl dichloride~O=C(Cl)CCCC(=O)Cl~~217	dimethylmalonyl chloride~CC(C)(C(=O)Cl)C(=O)Cl	allyl dichloroacetate~C=CCOC(=O)C(Cl)Cl
C5Cl2H6O3	3,3-dichlorooxolan-2-yl formate~O=COC1OCCC1(Cl)Cl
C5Cl2H7NO2	2,2-dichloro-N-methyl-3-oxobutanamide~CNC(=O)C(Cl)(Cl)C(C)=O
C5Cl2H8	1,1-dichloro-2,3-dimethylcyclopropane~CC1C(C)C1(Cl)Cl	1,2-dichlorocyclopentane~ClC1CCCC1Cl	1,3-dichloro-2-methyl-2-butene~CC(Cl)=C(C)CCl	1,4-dichloro-2-methylbut-2-ene~CC(=CCCl)CCl
C5Cl2H8N2O	3,4-dichloronitrosopiperidine~O=NN1CCC(Cl)C(Cl)C1
C5Cl2H8O	3,3-bis(chloromethyl)oxetane~ClCC1(CCl)COC1~19	3-chloropivaloyl chloride~CC(C)(CCl)C(=O)Cl~~111	5-chlorovaleryl chloride~O=C(Cl)CCCCCl	3,5-dichloropentan-2-one~CC(=O)C(Cl)CCCl	3,3-dichloropentan-2-one~CCC(Cl)(Cl)C(C)=O~~138	2-chloropentanoyl chloride~CCCC(Cl)C(=O)Cl~~156	2,2-dichloropentanal~CCCC(Cl)(Cl)C=O
C5Cl2H8O2	ethyl 2,3-dichloropropionate~CCOC(=O)C(Cl)CCl~~183	3,3'-dichloropivalic acid~CC(CCl)(CCl)C(=O)O~71	propyl dichloroacetate~CCCOC(=O)C(Cl)Cl~~176	isopropyl dichloroacetate~CC(C)OC(=O)C(Cl)Cl~~164	3,3-dichlorooxan-2-ol~OC1OCCCC1(Cl)Cl	4-chlorobutyl chloroformate~O=C(Cl)OCCCCCl	ethyl 2,2-dichloropropionate~CCOC(=O)C(C)(Cl)Cl	methyl 2,2-dichlorobutanoate~CCC(Cl)(Cl)C(=O)OC	methyl 2,3-dichloro-2-methylpropanoate~COC(=O)C(C)(Cl)CCl	methyl 2,4-dichlorobutanoate~COC(=O)C(Cl)CCCl	methyl 4,4-dichlorobutanoate~COC(=O)CCC(Cl)Cl	2,2-dichloropentanoic acid~CCCC(Cl)(Cl)C(=O)O	methyl 3,4-dichlorobutanoate~COC(=O)CC(Cl)CCl	3,3-dichloro-2-methoxyoxolane~COC1OCCC1(Cl)Cl	1-chloro-2-methylpropyl chloroformate~CC(C)C(Cl)OC(=O)Cl	1,3-dichloropropan-2-yl acetate~CC(=O)OC(CCl)CCl
C5Cl2H8O3	bis(2-chloroethyl) carbonate~O=C(OCCCl)OCCCl~8~241	2-hydroxyethyl 2,2-dichloropropanoate~CC(Cl)(Cl)C(=O)OCCO
C5Cl2H8S	2,2-dichloroethenyl propan-2-yl sulfide~CC(C)SC=C(Cl)Cl
C5Cl2H9NSi	(3-cyanopropyl)methyldichlorosilane~C[Si](Cl)(Cl)CCCC#N
C5Cl3H10NO	3-amino-1-trichloro-2-pentanol~CCC(N)C(O)C(Cl)(Cl)Cl
C5Cl3H11Si	amyltrichlorosilane~CCCCC[Si](Cl)(Cl)Cl~~172	trichloro(2-methylbutyl)silane~CCC(C)C[Si](Cl)(Cl)Cl	trichloro(3-methylbutyl)silane~CC(C)CC[Si](Cl)(Cl)Cl
C5Cl3H2N	2,3,6-trichloropyridine~ClC1=NC(Cl)=C(Cl)C=C1	3,4,5-trichloropyridine~ClC1=CN=CC(Cl)=C1Cl~72
C5Cl3H2NO	3,5,6-trichloro-2-pyridinol~O=C1NC(Cl)=C(Cl)C=C1Cl~174
C5Cl3H3O2	2-propynyl trichloroacetate~C#CCOC(=O)C(Cl)(Cl)Cl
C5Cl3H5O2	allyl trichloroacetate~C=CCOC(=O)C(Cl)(Cl)Cl	4-methyl-4-(trichloromethyl)-2-oxetanone~CC1(C(Cl)(Cl)Cl)CC(=O)O1
C5Cl3H5Si	trichloro(cyclopenta-2,4-dien-1-yl)silane~Cl[Si](Cl)(Cl)C1C=CC=C1
C5Cl3H7	1,1-dichloro-1-pentenyl chloride~ClCCCC=C(Cl)Cl
C5Cl3H7O	2,3,3-trichlorooxane~ClC1OCCCC1(Cl)Cl
C5Cl3H7O2	isopropyl trichloroacetate~CC(C)OC(=O)C(Cl)(Cl)Cl~~174	n-propyl trichloroacetate~CCCOC(=O)C(Cl)(Cl)Cl~~187
C5Cl3H9	1,1,1-tris(chloromethyl)ethane~CC(CCl)(CCl)CCl~18
C5Cl3H9O2	2,2,2-trichloro-1-isopropoxyethanol~CC(C)OC(O)C(Cl)(Cl)Cl
C5Cl3H9OSi	4-(methyldichlorosilyl)butyryl chloride~C[Si](Cl)(Cl)CCCC(=O)Cl
C5Cl3H9Si	trichlorocyclopentylsilane~Cl[Si](Cl)(Cl)C1CCCC1~~178
C5Cl4H2	tetrachlorocyclopentadiene~ClC1=C(Cl)C(Cl)=C(Cl)C1~64
C5Cl4H6	tetrachlorocyclopentane~ClC1CC(Cl)C(Cl)C1Cl
C5Cl4H8	pentaerythrityl tetrachloride~ClCC(CCl)(CCl)CCl~97	1,1,1,5-tetrachloropentane~ClCCCCC(Cl)(Cl)Cl
C5Cl4HN	2,3,5,6-tetrachloropyridine~ClC1=CC(Cl)=C(Cl)N=C1Cl~90~250	2,3,4,5-tetrachloropyridine~ClC1=C(Cl)C(Cl)=C(Cl)N=C1~21	2,3,4,6-tetrachloropyridine~ClC1=CC(Cl)=C(Cl)C(Cl)=N1~38~249
C5Cl5H	pentachlorocyclopentadiene~ClC1=C(Cl)C(Cl)C(Cl)=C1Cl~92
C5ClF2H5O2	1-chloro-1,1-difluoropentane-2,4-dione~CC(=O)CC(=O)C(F)(F)Cl
C5ClF3H10Si	trifluoropropyldimethylchlorosilane~C[Si](C)(Cl)CCC(F)(F)F~~118
C5ClF4H5	1-chloromethyl-2,2,3,3-tetrafluorocyclobutane~FC1(F)CC(CCl)C1(F)F
C5ClFH3N	2-chloro-5-fluoropyridine~FC1=CN=C(Cl)C=C1~19
C5ClH10N	N-chloropiperidine~ClN1CCCCC1~124
C5ClH10NO	2-chloro-N-(1-methylethyl)acetamide~CC(C)N=C(O)CCl~62	diethylcarbamoyl chloride~CCN(CC)C(=O)Cl~-32~186	2-chloro-N,N-dimethylpropanamide~CC(Cl)C(=O)N(C)C	3-chloro-2,2-dimethylpropanamide~CC(C)(CCl)C(N)=O~109
C5ClH10NS	diethylthiocarbamoyl chloride~CCN(CC)C(=S)Cl~48
C5ClH10O2P	2-chloro-5,5-dimethyl-1,3,2-dioxaphosphinane~CC1(C)COP(Cl)OC1
C5ClH10O3P	2-chloro-5,5-dimethyl-1,3,2~CC1(C)COP(=O)(Cl)OC1~105
C5ClH11	1-chloropentane~CCCCCCl~-99~108	1-chloro-3-methylbutane~CC(C)CCCl~-104~99	1-chloro-2-methylbutane~CCC(C)CCl~~98	2-chloro-2-methylbutane~CCC(C)(C)Cl~-73~85	2-chloropentane~CCCC(C)Cl~-80~99	3-chloropentane~CCC(Cl)CC~-105~95	1-chloro-2,2-dimethylpropane~CC(C)(C)CCl~-20~84	2-chloro-3-methylbutane~CC(C)C(C)Cl~~92
C5ClH11N2O	3-(2-chloroethyl)-1,1-dimethylurea~CN(C)C(=O)NCCCl
C5ClH11O	5-chloro-1-pentanol~OCCCCCCl	1-chloro-4-methoxybutane~COCCCCCl~~143	1-(2-chloroethoxy)propane~CCCOCCCl	3-chloro-2,2-dimethyl-1-propanol~CC(C)(CO)CCl~35	1-chloro-3-ethoxypropane~CCOCCCCl~~126	chloromethyl isobutyl ether~CC(C)COCCl	3-chloro-2-methyl-2-butanol~CC(Cl)C(C)(C)O	1-(1-chloroethyloxy)propane~CCCOC(C)Cl
C5ClH11O2	2-(2-methoxyethoxy)ethyl chloride~COCCOCCCl~~169	3-chloro-1,1-dimethoxypropane~COC(CCCl)OC
C5ClH11O3	2-chloro-1,1,1-trimethoxyethane~COC(CCl)(OC)OC
C5ClH11O4	monochloropentaerythritol~OCC(CO)(CO)COCl~137
C5ClH11Si	allyldimethylchlorosilane~C=CC[Si](C)(C)Cl~~111	chloromethyl-ethenyl-dimethyl-silane~C=C[Si](C)(C)CCl~~122
C5ClH12N	dimethylaminoisopropyl chloride~CC(Cl)CN(C)C
C5ClH12N3	N-chlorotetramethylguanidine~CN=C(N(C)C)N(C)Cl
C5ClH13OSi	chloromethyl-ethoxy-dimethyl-silane~CCO[Si](C)(C)CCl~~132	2-chloroethoxytrimethylsilane~C[Si](C)(C)OCCCl
C5ClH13Si	dimethylisopropylchlorosilane~CC(C)[Si](C)(C)Cl~~114	1-chloroethyltrimethylsilane~CC(Cl)[Si](C)(C)C~~118	propyldimethylchlorosilane~CCC[Si](C)(C)Cl~~114	(chloromethyl)(ethyl)dimethylsilane~CC[Si](C)(C)CCl
C5ClH15OSi2	pentamethylchlorodisiloxane~C[Si](C)(C)O[Si](C)(C)Cl~~119
C5ClH15Si2	chloropentamethyldisilane~C[Si](C)(C)[Si](C)(C)Cl~~134
C5ClH3	1-chloropenta-1,3-diyne~CC#CC#CCl
C5ClH3N2O2	5-chloro-2-pyrazinecarboxylic acid~O=C(O)C1=CN=C(Cl)C=N1~153
C5ClH3N4	6-chloropurine~ClC1=C2NC=NC2=NC=N1~176	2-chloropurine~ClC1=NC=C2NC=NC2=N1
C5ClH3O2	2-furoyl chloride~O=C(Cl)C1=CC=CO1~-1~173
C5ClH3O2S	5-chlorothiophene-2-carboxylic acid~O=C(O)C1=CC=C(Cl)S1~146	3-chlorothiophene-2-carboxylic acid~O=C(O)C1=C(Cl)C=CS1~186
C5ClH3OS	5-chlorothiophene-2-carbaldehyde~O=CC1=CC=C(Cl)S1
C5ClH4N	2-chloropyridine~ClC1=CC=CC=N1~-46~170	3-chloropyridine~ClC1=CC=CN=C1~135~151	4-chloropyridine~ClC1=CC=NC=C1~-43~151
C5ClH4N3O	4-amino-6-chloropyrimidine-5-carboxaldehyde~NC1=C(C=O)C(Cl)=NC=N1
C5ClH4NO	2-chloro-4(1H)-pyridinone~OC1=CC(Cl)=NC=C1~171	6-chloropyridin-2-ol~O=C1C=CC=C(Cl)N1~129	5-chloro-2-hydroxypyridine~O=C1C=CC(Cl)=CN1~163	5-chloro-3-hydroxypyridine~OC1=CC(Cl)=CN=C1~158	2-chloro-3-hydroxypyridine~OC1=CC=CN=C1Cl~165
C5ClH5N2	4-chloro-3-pyridinamine~NC1=C(Cl)C=CN=C1~82	6-chloro-2-pyridinamine~NC1=NC(Cl)=CC=C1~75	5-chloro-3-pyridinamine~NC1=CC(Cl)=CN=C1~82	2-amino-5-chloropyridine~NC1=NC=C(Cl)C=C1~137	3-amino-2-chloropyridine~NC1=CC=CN=C1Cl~78	5-amino-2-chloropyridine~NC1=CN=C(Cl)C=C1~83	4-amino-2-chloropyridine~NC1=CC(Cl)=NC=C1~91	2-(chloromethyl)pyrazine~ClCC1=NC=CN=C1	3-chloro-6-methylpyridazine~CC1=NN=C(Cl)C=C1~57	2-chloro-3-methylpyrazine~CC1=NC=CN=C1Cl
C5ClH5N2O	3-chloro-6-methoxypyridazine~COC1=NN=C(Cl)C=C1~84	5-chloro-2-methoxypyrimidine~COC1=NC=C(Cl)C=N1	5-chloro-1-methylpyrimidin-2-one~CN1C=C(Cl)C=NC1=O
C5ClH5N2O2	6-(chloromethyl)uracil~O=C1C=C(CCl)NC(=O)N1~208	6-chloro-1-methyluracil~CN1C(=O)NC(=O)C=C1Cl
C5ClH5N2S	4-chloro-2-methylthiopyrimidine~CSC1=NC=CC(Cl)=N1~-2
C5ClH5O	2-(chloromethyl)furan~ClCC1=CC=CO1	3-(chloromethyl)furan~ClCC1=COC=C1
C5ClH5O2	2-butyn-1-yl chloroformate~CC#CCOC(=O)Cl	3-butyn-1-yl chloroformate~C#CCCOC(=O)Cl
C5ClH5O3	3-chloro-5-hydroxy-4-methyl-2(5H)-furanone~CC1=C(Cl)C(=O)OC1O	2-chloro-3-methyl-4-oxobutenoic acid~CC(C=O)=C(Cl)C(=O)O
C5ClH5S	2-(chloromethyl)thiophene~ClCC1=CC=CS1	2-chloro-5-methylthiophene~CC1=CC=C(Cl)S1	2-chloro-3-methylthiophene~CC1=C(Cl)SC=C1~155
C5ClH6N3	2-amino-4-chloro-6-methylpyrimidine~CC1=CC(Cl)=NC(N)=N1~182	5-chloropyridine-2,3-diamine~NC1=C(N)N=CC(Cl)=C1~172
C5ClH6N3O	2-amino-4-chloro-6-methoxypyrimidine~COC1=NC(N)=NC(Cl)=C1~165
C5ClH6N3S	4-amino-6-chloro-2-(methylthio)pyrimidine~CSC1=NC(N)=CC(Cl)=N1~126
C5ClH6NO2	1-(chloromethyl)pyrrolidine-2,5-dione~O=C1CCC(=O)N1CCl
C5ClH7	5-chloro-1-pentyne~C#CCCCCl~120	3-chloro-3-methyl-1-butyne~C#CC(C)(C)Cl~-61~76	3-chlorocyclopentene~ClC1C=CCC1	4-chloro-3-methylbut-1-yne~C#CC(C)CCl	1-chloro-1-cyclopentene~ClC1=CCCC1~~114	2-chloro-3-methylbuta-1,3-diene~C=C(C)C(=C)Cl~~37	1-chloro-2-methylbuta-1,3-diene~C=CC(C)=CCl~~107
C5ClH7N2	5-chloro-1,3-dimethylpyrazole~CC1=NN(C)C(Cl)=C1~~158	4-chloro-3,5-dimethyl-1H-pyrazole~CC1=NNC(C)=C1Cl
C5ClH7N2O	2-chloro-N-(2-cyanoethyl)acetamide~N#CCCNC(=O)CCl
C5ClH7N2O2	1-chloroacetyl-3-pyrazolidinone~O=C1CCN(C(=O)CCl)N1	1-chloro-5,5-dimethylimidazolidine-2,4-dione~CC1(C)C(=O)NC(=O)N1Cl~150
C5ClH7N4	6-chloro-n4-methyl-4,5-pyrimidinediamine~CNC1=NC=NC(Cl)=C1N
C5ClH7O	2-chlorocyclopentanone~O=C1CCCC1Cl	3,3-dimethylacryloyl chloride~CC(C)=CC(=O)Cl~~146	5-chloropent-1-en-3-one~C=CC(=O)CCCl	4-pentenoyl chloride~C=CCCC(=O)Cl~~132
C5ClH7O2	2-chloroethyl acrylate~C=CC(=O)OCCCl	3-chloroacetylacetone~CC(=O)C(Cl)C(C)=O~43~152	5-(chloromethyl)dihydrofuran-2(3H)-one~O=C1CCC(CCl)O1	ethyl 2-chloroacrylate~C=C(Cl)C(=O)OCC	allyl chloroacetate~C=CCOC(=O)CCl~~145	2-methylprop-2-enyl carbonochloridate~C=C(C)COC(=O)Cl~~130	3-butenyl chloroformate~C=CCCOC(=O)Cl	methyl (e)-2-chlorobut-2-enoate~CC=C(Cl)C(=O)OC	cyclobutyl chloroformate~O=C(Cl)OC1CCC1
C5ClH7O3	ethyl (chloroformyl)acetate~CCOC(=O)CC(=O)Cl	methyl 4-chloroacetoacetate~COC(=O)CC(=O)CCl	methyl 4-chloro-4-oxobutanoate~COC(=O)CCC(=O)Cl~175	1-acetoxy-3-chloroacetone~CC(=O)OCC(=O)CCl	methyl 2-chloroacetoacetate~COC(=O)C(Cl)C(C)=O~~137	2-acetoxypropionyl chloride~CC(=O)OC(C)C(=O)Cl
C5ClH7O4	dimethyl chloromalonate~COC(=O)C(Cl)C(=O)OC
C5ClH8N	5-chlorovaleronitrile~N#CCCCCCl	2-chloro-3-methylbutanenitrile~CC(C)C(Cl)C#N
C5ClH8N3O	1-isopropylchlorohydroxytriazole~CC(C)N1NC(=O)N=C1Cl	1-(2-chloroethyl)-3-(cyanomethyl)urea~N#CCNC(=O)NCCCl
C5ClH8NO	1-(chloromethyl)pyrrolidin-2-one~O=C1CCCN1CCl
C5ClH8NO2	2-chloro-N-methyl-3-oxobutanamide~CNC(=O)C(Cl)C(C)=O~80	3-chloro-4,4-dimethyl-2-oxazolidinone~CC1(C)COC(=O)N1Cl
C5ClH8NO3	N-chloroacetyl urethane~CCOC(=O)NC(=O)CCl
C5ClH9	1-chloro-3-methyl-2-butene~CC(C)=CCCl~~109	chlorocyclopentane~ClC1CCCC1~342	1-chloro-3-methyl-1-butene~CC(C)C=CCl	4-chloro-2-pentene~CC=CC(C)Cl	2-chloro-2-pentene~CCC=C(C)Cl	2-chloro-3-methyl-2-butene~CC(C)=C(C)Cl	2-chloro-3-methylbut-1-ene~C=C(Cl)C(C)C~~77	3-chloro-2-methyl-1-butene~C=C(C)C(C)Cl~~94	3-chloro-3-methyl-1-butene~C=CC(C)(C)Cl	4-chloro-1-pentene~C=CCC(C)Cl	2-chloro-1-pentene~C=C(Cl)CCC	5-chloro-1-pentene~C=CCCCCl~~105	4-chloro-3-methyl-1-butene~C=CC(C)CCl	chloro-2-methyl-butene~CCC(C)=CCl	3-chloropent-1-ene~C=CC(Cl)CC	1-chloro-2-methyl-2-butene~CC=C(C)CCl
C5ClH9N2O	4-chloronitrosopiperidine~O=NN1CCC(Cl)CC1	3-chloronitrosopiperidine~O=NN1CCCC(Cl)C1
C5ClH9O	5-chloro-2-pentanone~CC(=O)CCCCl	tetrahydrofurfuryl chloride~ClCC1CCCO1~~150	ethylmethylacetylchloride~CCC(C)C(=O)Cl~~116	pivaloyl chloride~CC(C)(C)C(=O)Cl~88~104	isovaleryl chloride~CC(C)CC(=O)Cl~~114	3-(chloromethyl)-3-methyloxetane~CC1(CCl)COC1~138~155	4-chlorotetrahydropyran~ClC1CCOCC1~~150	valeryl chloride~CCCCC(=O)Cl~-110~124	1-chloro-3-pentanone~CCC(=O)CCCl	3-chloro-3-methylbutan-2-one~CC(=O)C(C)(C)Cl
C5ClH9O2	3-chloropivalic acid~CC(C)(CCl)C(=O)O~41~215	ethyl 2-chloropropionate~CCOC(=O)C(C)Cl~~147	3-chloropropyl acetate~CC(=O)OCCCCl~~164	isobutyl chloroformate~CC(C)COC(=O)Cl~-80~129	isopropyl chloroacetate~CC(C)OC(=O)CCl~~150	methyl 4-chlorobutyrate~COC(=O)CCCCl~~161	ethyl 3-chloropropionate~CCOC(=O)CCCl~~162	sec-butyl chloroformate~CCC(C)OC(=O)Cl~~126	5-chlorovaleric acid~O=C(O)CCCCCl~18~234	methyl 2-chloroisobutyrate~COC(=O)C(C)(C)Cl~150	butyl chloroformate~CCCCOC(=O)Cl~~142	propyl chloroacetate~CCCOC(=O)CCl~~160	2-chloro-3-methylbutanoic acid~CC(C)C(Cl)C(=O)O	methyl 3-chlorobutanoate~COC(=O)CC(C)Cl	methyl 2-chlorobutanoate~CCC(Cl)C(=O)OC	2-chloro-2-methylbutyric acid~CCC(C)(Cl)C(=O)O	chloromethyl butyrate~CCCC(=O)OCCl	1-chloropropan-2-yl acetate~CC(=O)OC(C)CCl~~148
C5ClH9O3	2-ethoxyethyl chloroformate~CCOCCOC(=O)Cl	1-chloroethyl ethyl carbonate~CCOC(=O)OC(C)Cl	2-methoxyethyl chloroacetate~COCCOC(=O)CCl
C5ClH9O4	tert-butyl chloroperoxyformate~CC(C)(C)OC(=O)OOCl
C5ClH9S	allyl 2-chloroethylsulfide~C=CCSCCCl
C5ClH9Si	(chloroethynyl)(trimethyl)silane~C[Si](C)(C)C#CCl
C5F2H10	1,1-difluoro-3-methylbutane~CC(C)CC(F)F	1,5-difluoropentane~FCCCCCF	2,2-difluoropentane~CCCC(C)(F)F~~60
C5F2H10N2O	1,3-bis(2-fluoroethyl)urea~O=C(NCCF)NCCF
C5F2H3N	2,6-difluoropyridine~FC1=CC=CC(F)=N1~~125
C5F2H5P	cyclopenta-2,4-dien-1-yl(difluoro)phosphane~FP(F)C1C=CC=C1
C5F2H6	1,1-difluoro-2-vinylcyclopropane~C=CC1CC1(F)F	4,4-difluorocyclopentene~FC1(F)CC=CC1
C5F2H8	1,1-difluorocyclopentane~FC1(F)CCCC1
C5F3H5N2	5-methyl-3-(trifluoromethyl)-1H-pyrazole~CC1=CC(C(F)(F)F)=NN1
C5F3H5O2	1-(trifluoromethyl)cyclopropanecarboxylic acid~O=C(O)C1(C(F)(F)F)CC1~88	trifluoroacetylacetone~CC(=O)CC(=O)C(F)(F)F~~107	2,2,2-trifluoroethyl acrylate~C=CC(=O)OCC(F)(F)F~~46	1-(trifluoromethyl)vinyl acetate~C=C(OC(C)=O)C(F)(F)F~~86	trifluoromethyl methacrylate~C=C(C)C(=O)OC(F)(F)F	allyl trifluoroacetate~C=CCOC(=O)C(F)(F)F~~66	methyl 4,4,4-trifluorobut-2-enoate~COC(=O)C=CC(F)(F)F	trifluoromethyl (2-hydroxy-1-propenyl) ketone~CC(=O)C=C(O)C(F)(F)F~-41
C5F3H5Si	cyclopenta-2,4-dien-1-yl(trifluoro)silane~F[Si](F)(F)C1C=CC=C1
C5F3H7O2	3,3,3-trifluoro-2,2-dimethylpropanoic acid~CC(C)(C(=O)O)C(F)(F)F~70	isopropyl trifluoroacetate~CC(C)OC(=O)C(F)(F)F~~74	3-(trifluoromethyl)butyric acid~CC(CC(=O)O)C(F)(F)F	ethyl 3,3,3-trifluoropropionate~CCOC(=O)CC(F)(F)F	propyl trifluoroacetate~CCCOC(=O)C(F)(F)F
C5F3H8NO	5-methyl-2-(trifluoromethyl)-1,3-oxazolidine~CC1CNC(C(F)(F)F)O1
C5F3H9	1,1,1-trifluoropentane~CCCCC(F)(F)F	1,1,1-trifluoro-3-methylbutane~CC(C)CC(F)(F)F~~31
C5F4	1,5,5,5-tetrafluoropenta-1,3-diyne~FC#CC#CC(F)(F)F
C5F4H6O	2,2,3,3-tetrafluorocyclobutylmethanol~OCC1CC(F)(F)C1(F)F~~154
C5F4H8	2,2,4,4-tetrafluoropentane~CC(F)(F)CC(C)(F)F~~75	2,2-bis(fluoromethyl)-1,3-difluoropropane~FCC(CF)(CF)CF~89
C5F4H8O	2-methyl-3,3,4,4-tetrafluoro-2-butanol~CC(C)(O)C(F)(F)C(F)F~~120
C5F4HN	2,3,5,6-tetrafluoropyridine~FC1=CC(F)=C(F)N=C1F~~102
C5FH11	1-fluoropentane~CCCCCF~-120~63	2-fluoro-2-methylbutane~CCC(C)(C)F	3-fluoropentane~CCC(F)CC	1-fluoro-2,2-dimethyl-propane~CC(C)(C)CF	2-fluoropentane~CCCC(C)F
C5FH11O	5-fluoropentan-1-ol~OCCCCCF
C5FH11O4	monofluoropentaerythritol~OCC(CO)(CO)COF~205
C5FH12N	5-fluoropentan-1-amine~NCCCCCF
C5FH3O2	2-furoylfluoride~O=C(F)C1=CC=CO1
C5FH4N	3-fluoropyridine~FC1=CC=CN=C1~~107	2-fluoropyridine~FC1=CC=CC=N1~~125	4-fluoropyridine~FC1=CC=NC=C1
C5FH4NO	2-fluoro-3-pyridinol~OC1=CC=CN=C1F~126
C5FH5N2	6-fluoro-3-pyridinamine~NC1=CN=C(F)C=C1~91
C5FH5N2O	5-fluoro-1-methylpyrimidin-2(1H)-one~CN1C=C(F)C=NC1=O	5-fluoro-2-methoxypyrimidine~COC1=NC=C(F)C=N1~~164
C5FH5N2O2	1-methyl-5-fluorouracil~CN1C=C(F)C(=O)NC1=O~259
C5FH7O2	methyl gamma-fluorocrotonate~COC(=O)C=CCF
C5FH8N	5-fluorovaleronitrile~N#CCCCCF
C5FH8NO	3-(2-fluoroethoxy)propanenitrile~N#CCCOCCF
C5FH8NS	4-fluorobutyl thiocyanate~N#CSCCCCF
C5FH9	fluorocyclopentane~FC1CCCC1	5-fluoropent-1-ene~C=CCCCF
C5FH9O	2,2-dimethylpropanoyl fluoride~CC(C)(C)C(=O)F~68
C5FH9O2	methyl 4-fluorobutyrate~COC(=O)CCCF	butyl fluoromethanoate~CCCCOC(=O)F~~92
C5FH9O2S	methyl gamma-fluoro-beta-hydroxythiolbutyrate~CSC(=O)CC(O)CF	methyl 4-fluoro-2-hydroxybutanethioate~CSC(=O)C(O)CCF
C5FH9O3	methyl 4-fluoro-2-hydroxybutanoate~COC(=O)C(O)CCF
C5FH9Si	(fluoroethynyl)(trimethyl)silane~C[Si](C)(C)C#CF
C5H10	1-pentene~C=CCCC~-165~30	2-pentene~CC=CCC~-140~36	2-methyl-2-butene~CC=C(C)C~-134~38	2-methyl-1-butene~C=C(C)CC~-138~31	1,2-dimethylcyclopropane~CC1CC1C	3-methyl-1-butene~C=CC(C)C~-168~20	Cyclopentane~C1CCCC1~-93~49	1,1-dimethylcyclopropane~CC1(C)CC1~-109~21	methylcyclobutane~CC1CCC1~-161~37	ethylcyclopropane~CCC1CC1~-149~36
C5H10N2	dmapn~CN(C)CCC#N~-44~177	diethylcyanamide~CCN(C#N)CC~-81~187	2,4-dimethyl-2-imidazoline~CC1=NCC(C)N1	4,4-dimethyl-2-imidazoline~CC1(C)CN=CN1	3-(ethylamino)propanenitrile~CCNCCC#N	2-amino-2-methylbutanenitrile~CCC(C)(N)C#N
C5H10N2O	1,3-dimethyl-2-imidazolidinone~CN1CCN(C)C1=O~8~221	prolinamide~NC(=O)C1CCCN1~93	N-nitrosopiperidine~O=NN1CCCCC1~170~211	1-formylpiperazine~O=CN1CCNCC1~206	N,N-dimethyl-1-aziridinecarboxamide~CN(C)C(=O)N1CC1	2-methylcyclopropane-1-carbohydrazide~CC1CC1C(=O)NN	1-pyrrolidinecarboxamide~NC(=O)N1CCCC1	1-(dimethylhydrazinylidene)propan-2-one~CC(=O)C=NN(C)C
C5H10N2O2	N-nitrosomethyl(2-oxobutyl)amine~CCC(=O)CNCN=O	N-nitrosoallylethanolamine~C=CCN(CCO)N=O	N-nitroso-3-hydroxypiperidine~O=NN1CCCC(O)C1	N-nitroso-4-hydroxypiperidine~O=NN1CCC(O)CC1	1-(2-hydroxyethyl)-2-imidazolidinone~O=C1NCCN1CCO~50	2-acetamidopropanamide~CC(=O)NC(C)C(N)=O	2,4-pentanedione dioxime~CC(CC(C)=NO)=NO~150	N-nitroso-n-propylacetamide~CCCN(N=O)C(C)=O	2-methyl-4-nitroso-morpholine~CC1CN(N=O)CCO1
C5H10N2O2S	dimethylolethylenethiourea~OCN1CCN(CO)C1=S	methyl N-(methylcarbamoyloxy)ethanimidothioate~CNC(=O)ON=C(C)SC~79
C5H10N2O3	glutamine~NC(=O)CCC(N)C(=O)O~182	1,3-dimethylol-2-imidazolidinone~O=C1N(CO)CCN1CO~101	nitrosoethylurethane~CCOC(=O)N(CC)N=O	glycyl-dl-alanine~CC(NC(=O)CN)C(=O)O~192	alanylglycine~CC(N)C(=O)NCC(=O)O	N-nitrososarcosine ethyl ester~CCOC(=O)CN(C)N=O	eamn~CCN(COC(C)=O)N=O	4-(N-nitroso-N-methylamino)butyric acid~CN(CCCC(=O)O)N=O	1-(methylnitrosamino)ethyl acetate~CC(=O)OC(C)N(C)N=O
C5H10N2OS	1-(2-hydroxyethyl)imidazolidine-2-thione~OCCN1CCNC1=S~137	tdot~CN1COCN(C)C1=S~112	2-ethyl-N-nitrosothiazolidine~CCC1SCCN1N=O
C5H10N2S	1,3-dimethylimidazolidine-2-thione~CN1CCN(C)C1=S~111	1-methyl-1,3-diazinane-2-thione~CN1CCCNC1=S~130	N-ethylimidazolidin-2-thione~CCN1CCNC1=S
C5H10N2S2	dazomet~CN1CSC(=S)N(C)C1~106
C5H10N4	1-propyl-1H-1,2,4-triazol-3-amine~CCCN1C=NC(N)=N1	2-propyl-1,2,4-triazol-3-amine~CCCN1N=CN=C1N	3-cyano-1,1,2-trimethylguanidine~CN=C(NC#N)N(C)C	4-propyl-1,2,4-triazol-3-amine~CCCN1C=NN=C1N
C5H10O	3-methylbutanal~CC(C)CC=O~-51~92	2-methylbutyraldehyde~CCC(C)C=O~91~92	2-methyl-3-buten-2-ol~C=CC(C)(C)O~-41~99	pentanal~CCCCC=O~-81~103	1,2-epoxypentane~CCCC1CO1~~90	3-methyl-2-butanone~CC(=O)C(C)C~-93~94	3-pentanone~CCC(=O)CC~-39~102	2-pentanone~CCCC(C)=O~-77~102	2-methyltetrahydrofuran~CC1CCCO1~-136~80	1-cyclopropylethanol~CC(O)C1CC1~-32~123	3-methyl-2-buten-1-ol~CC(C)=CCO~60~144	2,2,3-trimethyloxirane~CC1OC1(C)C~~76	1-penten-3-ol~C=CC(O)CC~155	trimethylacetaldehyde~CC(C)(C)C=O~1~74	3-methyl-3-buten-1-ol~C=C(C)CCO~128~132	tetrahydropyran~C1CCOCC1~-49~88	3-penten-2-ol~CC=CC(C)O~~118	3,3-dimethyloxetane~CC1(C)COC1~~78	cyclobutanemethanol~OCC1CCC1~68~142	4-penten-2-ol~C=CCC(C)O~~116	2-isopropyloxirane~CC(C)C1CO1~~81	2-ethyl-2-methyloxirane~CCC1(C)CO1~~81	vinyl isopropyl ether~C=COC(C)C~-140~56	pent-3-en-1-ol~CC=CCCO~~53	2-penten-1-ol~CCC=CCO~~138	4-penten-1-ol~C=CCCCO~60~136	3-methylbut-3-en-2-ol~C=C(C)C(C)O~~114	propyl vinyl ether~C=COCCC~~65	2-ethoxypropene~C=C(C)OCC~-107~62	(2-methylcyclopropyl)methanol~CC1CC1CO~~133	ethyl propenyl ether~CC=COCC~~69	2-methyl-3-buten-1-ol~C=CC(C)CO~~120	1-methylcyclopropanemethanol~CC1(CO)CC1~-15~121	cyclopentanol~OC1CCCC1~-17~140	allyl ethyl ether~C=CCOCC~~65	1-methoxybut-1-ene~CCC=COC	2-methoxybut-2-ene~CC=C(C)OC~-118~73	2-cyclopropylethanol~OCCC1CC1~~135	2-methylbut-2-en-1-ol~CC=C(C)CO~~137	3-methyltetrahydrofuran~CC1CCOC1~~86	1-methylcyclobutanol~CC1(O)CCC1	2-methoxy-1-butene~C=C(CC)OC	3-methylbut-2-en-2-ol~CC(C)=C(C)O	3-methoxy-2-methyl-prop-1-ene~C=C(C)COC~-113~66	penten-1-ol~CCCC=CO	2-ethyl-3-methyl-oxirane~CCC1OC1C
C5H10O2	2-methylbutanoic acid~CCC(C)C(=O)O~-48~176	valeric acid~CCCCC(=O)O~-34~186	isovaleric acid~CC(C)CC(=O)O~-30~176	2-allyloxyethanol~C=CCOCCO~~158	tetrahydrofurfuryl alcohol~OCC1CCCO1~-80~176	isopropyl acetate~CC(=O)OC(C)C~-73~89	pivalic acid~CC(C)(C)C(=O)O~36~164	3-acetyl-1-propanol~CC(=O)CCCO~~209	3-hydroxy-2,2-dimethylpropanal~CC(C)(C=O)CO~90~173	propyl acetate~CCCOC(C)=O~-93~101	3-methyl-3-oxetanemethanol~CC1(CO)COC1	ethyl propionate~CCOC(=O)CC~-74~99	methyl isobutyrate~COC(=O)C(C)C~-85~92	2-methoxyethyl vinyl ether~C=COCCOC~-83~107	tetrahydro-4-pyranol~OC1CCOCC1	isobutyl formate~CC(C)COC=O~-95~98	methyl butyrate~CCCC(=O)OC~-86~102	tetrahydro-3-furanmethanol~OCC1CCOC1	2-hydroxytetrahydropyran~OC1CCCCO1	tert-butyl formate~CC(C)(C)OC=O~~83	sec-butyl formate~CCC(C)OC=O~~94	3-hydroxy-3-methyl-2-butanone~CC(=O)C(C)(C)O~84~148	3-hydroxy-2-pentanone~CCC(O)C(C)=O~134~148	ethyl glycidyl ether~CCOCC1CO1~~126	cyclopentane-1,2-diol~OC1CCCC1O~46~226	3-ethoxypropionaldehyde~CCOCCC=O~59~135	acrolein dimethyl acetal~C=CC(OC)OC~~88	3-methoxybutanal~COC(C)CC=O~~128	butyl formate~CCCCOC=O~-90~106	1,3-dioxepane~C1CCOCOC1~~114	3-methoxy-2,2-dimethyloxirane~COC1OC1(C)C~97	4-methyl-1,3-dioxane~CC1CCOCO1~-44~115	2-methyltetrahydro-2-furanol~CC1(O)CCCO1	2,2-dimethyl-1,3-dioxolane~CC1(C)OCCO1~~92	1,3-cyclopentanediol~OC1CCC(O)C1~83	2,4-dimethyl-1,3-dioxolane~CC1COC(C)O1~~118	4-hydroxy-3-methyl-2-butanone~CC(=O)C(C)CO~~92	2-ethyl-1,3-dioxolane~CCC1OCCO1~~106	1,2-dimethoxyprop-1-ene~COC=C(C)OC	4-hydroxypentan-2-one~CC(=O)CC(C)O~~177	5-hydroxypentanal~O=CCCCCO	2-hydroxy-3-methylbutanal~CC(C)C(O)C=O	2-methyl-1,3-dioxane~CC1OCCCO1~~109	4-methoxybutan-2-one~COCCC(C)=O	1-(methoxymethoxy)prop-1-ene~CC=COCOC	1-hydroxy-2-pentanone~CCCC(=O)CO	3-(methoxymethoxy)prop-1-ene~C=CCOCOC	1,2-dioxepane~C1CCOOCC1	2,3-dimethoxyprop-1-ene~C=C(COC)OC
C5H10O2S	methyl 3-(methylthio)propionate~COC(=O)CCSC	ethyl 3-mercaptopropionate~CCOC(=O)CCS	ethyl (methylthio)acetate~CCOC(=O)CSC	ethyl 2-mercaptopropionate~CCOC(=O)C(C)S	3-(methylthio)butyric acid~CSC(C)CC(=O)O	2-mercaptoethyl propanoate~CCC(=O)OCCS	1,3,6-dioxathiocane~C1CSCCOCO1
C5H10O2S2	2-mercaptoethyl 3-mercaptopropionate~O=C(CCS)OCCS
C5H10O3	2-methoxyethyl acetate~COCCOC(C)=O~-70~142	2-hydroxy-3-methylbutanoic acid~CC(C)C(O)C(=O)O~57	pyruvic aldehyde dimethyl acetal~COC(OC)C(C)=O~-57~145	ethyl lactate~CCOC(=O)C(C)O~-25~154	hydroxyisovaleric acid~CC(C)(O)CC(=O)O~-32~162	2-hydroxy-2-methylbutyric acid~CCC(C)(O)C(=O)O~74	methyl (s)-(+)-3-hydroxy-2-methylpropionate~COC(=O)C(C)CO	methyl 3-hydroxybutyrate~COC(=O)CC(C)O~175	2-hydroxyvaleric acid~CCCC(O)C(=O)O~34	diethyl carbonate~CCOC(=O)OCC~-43~126	2-hydroxypropyl acetate~CC(=O)OCC(C)O~~162	methyl 3-methoxypropionate~COCCC(=O)OC~~141	methyl 2-hydroxyisobutyrate~COC(=O)C(C)(C)O~~131	hydroxypivalic acid~CC(C)(CO)C(=O)O~124	3-ethoxypropionic acid~CCOCCC(=O)O	isopropoxyacetic acid~CC(C)OCC(=O)O	3-methoxybutanoic acid~COC(C)CC(=O)O	dimethylolpropionaldehyde~CC(C=O)(CO)CO	methyl 2-methoxypropionate~COC(=O)C(C)OC~~130	methyl 2-hydroxybutanoate~CCC(O)C(=O)OC	3,3-dimethoxypropanal~COC(CC=O)OC	ethyl methoxyacetate~CCOC(=O)COC~~142	1,3,6-trioxocane~C1COCOCCO1	2-methyl-1,3-dioxolane-4-methanol~CC1OCC(CO)O1	1-hydroxypropan-2-yl acetate~CC(=O)OC(C)CO	propyl glycolate~CCCOC(=O)CO	ethyl 3-hydroxypropanoate~CCOC(=O)CCO	2-hydroxymethyl-1,3-dioxane~OCC1OCCCO1	methyl 2-ethoxyacetate~CCOCC(=O)OC
C5H10O3S	2-hydroxy-4-(methylthio)butyric acid~CSCCC(O)C(=O)O	ethyl 2-mercaptoethylcarbonate~CCOC(=O)OCCS
C5H10O4	acetin~CC(=O)OCC(O)CO~-78	2,2-bis(hydroxymethyl)propionic acid~CC(CO)(CO)C(=O)O~196	2-deoxy-β-d-erythro-pentofuranose~OCC1OC(O)CC1O~91	2-deoxy-d-ribose~O=CCC(O)C(O)CO~90	methyl dimethoxyacetate~COC(=O)C(OC)OC	methyl 2-methylglycerate~COC(=O)C(C)(O)CO
C5H10O4S	glyceryl monothioglycolate~O=C(CS)OCC(O)CO
C5H10O5	arabinose~O=CC(O)C(O)C(O)CO~158	pentopyranose~OC1COC(O)C(O)C1O~158	threo-2-pentulose~O=C(CO)C(O)C(O)CO	1,3,5,7,9-pentaoxecane~C1OCOCOCOCO1~61
C5H10OS	methyl thiobutyrate~CCCC(=O)SC	propyl thioacetate~CCCSC(C)=O~~138	1-(methylthio)-2-butanone~CCC(=O)CSC	2-methyl-3-tetrahydrofuranthiol~CC1OCCC1S	3-methylthio-2-butanone~CSC(C)C(C)=O	4-methylthio-2-butanone~CSCCC(C)=O	(ethylthio)acetone~CCSCC(C)=O	3-mercapto-2-pentanone~CCC(S)C(C)=O	ethyl thiopropionate~CCSC(=O)CC~-95~131	thian-3-ol~OC1CCCSC1~14	2,4-dimethyl-1,3-oxathiolane~CC1COC(C)S1	2-(methylthio)isobutyraldehyde~CSC(C)(C)C=O~~141	propan-2-yl ethanethioate~CC(=O)SC(C)C~~123	2,2-dimethyl-1,3-oxathiolane~CC1(C)OCCS1
C5H10OS2	diethyl xanthate~CCOC(=S)SCC	s,s'-diethyl dithiocarbonate~CCSC(=O)SCC	2-(methyldithio)isobutyraldehyde~CSSC(C)(C)C=O	o-isopropyl S-methyl dithiocarbonate~CSC(=S)OC(C)C
C5H10OSi	2-trimethylsilylethenone~C[Si](C)(C)C=C=O~~81
C5H10S	2-methyltetrahydrothiophene~CC1CCCS1~-101~134	thiane~C1CCSCC1~19~142	prenylthiol~CC(C)=CCS~~126	allyl ethyl sulfide~C=CCSCC	cyclopentanethiol~SC1CCCC1~~132	trimethylthiirane~CC1SC1(C)C	2-methyl-3-(methylthio)-1-propene~C=C(C)CSC	3-methylthiolane~CC1CCSC1	4-methyl-3-thia-1-pentene~C=CSC(C)C	ethyl-1-propenylsulfide~CC=CSCC	crotyl methyl sulfide~CC=CCSC
C5H10S2	2-methyl-1,3-dithiane~CC1SCCCS1	ethylthiothiiran-2-ylmethane~CCSCC1CS1	1,2-dithiepane~C1CCSSCC1	2,2-dimethyl-1,3-dithiolane~CC1(C)SCCS1	4-methyl-1,3-dithiane~CC1CCSCS1
C5H10S3	5,5-dimethyl-1,2,3-trithiane~CC1(C)CSSSC1
C5H10S5	1,3,5,7,9-pentathiecane~C1SCSCSCSCS1
C5H10Si	trimethylsilylacetylene~C#C[Si](C)(C)C~~52
C5H11N	piperidine~C1CCNCC1~-11~106	allyldimethylamine~C=CCN(C)C~61~62	N-methylpyrrolidine~CN1CCCC1~79~206	tert-butylazomethine~C=NC(C)(C)C~~64	1-cyclopropylethanamine~CC(N)C1CC1	2-methylpyrrolidine~CC1CCCN1~~100	3-methylpyrrolidine~CC1CCNC1~-103	cyclopentylamine~NC1CCCC1~-83~108	N,N-dimethylprop-1-en-1-amine~CC=CN(C)C	N-ethylidenepropylamine~CC=NCCC~~74	propionaldehyde ethylimine~CCC=NCC	N-isopropylacetaldimine~CC=NC(C)C	2-methylbut-3-en-2-amine~C=CC(C)(C)N	1,2,2-trimethylaziridine~CN1CC1(C)C
C5H11N3	4,7-diazaheptane-1-nitrile~N#CCCNCCN	2-(4,5-dihydroimidazol-1-yl)ethanamine~NCCN1C=NCC1
C5H11N3O	1-methyl-4-nitrosopiperazine~CN1CCN(N=O)CC1	1-(2-aminoethyl)imidazolidin-2-one~NCCN1CCNC1=O	2-butanone semicarbazone~CCC(C)=NNC(N)=O~140
C5H11N3O2	1-butyl-1-nitrosourea~CCCCN(N=O)C(N)=O	N-isobutyl-N-nitrosourea~CC(C)CN(N=O)C(N)=O	1,3-diethyl-1-nitrosourea~CCNC(=O)N(CC)N=O	nitrosodimethylethylurea~CCN(N=O)C(=O)N(C)C	5-(2-hydroxyethyl)-1,3,5-triazinan-2-one~O=C1NCN(CCO)CN1~160	1-butan-2-yl-1-nitrosourea~CCC(C)N(N=O)C(N)=O
C5H11N3Si	1-trimethylsilyl-1,2,4-triazole~C[Si](C)(C)N1C=NC=N1	1-(trimethylsilyl)-1H-1,2,3-triazole~C[Si](C)(C)N1C=CN=N1
C5H11NO	3-hydroxypiperidine~OC1CCCNC1~62	prolinol~OCC1CCCN1~74	4-methylmorpholine~CN1CCOCC1~-64~121	tetrahydrofurfurylamine~NCC1CCCO1~108~153	2-aminocyclopentanol~NC1CCCC1O	N-tert-butylformamide~CC(C)(C)NC=O~16~202	(dimethylamino)acetone~CC(=O)CN(C)C~~32	isovaleramide~CC(C)CC(N)=O~137~226	piperidin-1-ol~ON1CCCCC1~39	1-methyl-3-pyrrolidinol~CN1CCC(O)C1	N,N-diethylformamide~CCN(C=O)CC~60~175	pivalamide~CC(C)(C)C(N)=O~154~212	oxazolidine a~CC1(C)COCN1~~128	N,N-dimethylpropionamide~CCC(=O)N(C)C~-45~176	N-methylbutanamide~CCCC(=O)NC~110	n-butylformamide~CCCCNC=O~~125	N,2-dimethylpropanamide~CNC(=O)C(C)C	N-ethylpropionamide~CCNC(=O)CC	pentanamide~CCCCC(N)=O~104~225	N-isopropylacetamide~CC(=O)NC(C)C~~222	2-methyl-3-propyl-1,2-oxaziridine~CCCC1ON1C	4-hydroxypiperidine~OC1CCNCC1~86~212	3-ethenoxypropan-1-amine~C=COCCCN~~142	n-propylethanamide~CCCNC(C)=O~~225	N-(3-methylbutylidene)hydroxylamine~CC(C)CC=NO~48~161	2-methyl-1,2-oxazinane~CN1CCCCO1~~94	2-methyl-2-nitroso-butane~CCC(C)(C)N=O	N-(2,2-dimethylpropylidene)hydroxylamine~CC(C)(C)C=NO	2-pentanone oxime~CCCC(C)=NO~~169	N-methoxybutan-1-imine~CCCC=NOC
C5H11NO2	valine~CC(C)C(N)C(=O)O~315	norvaline~CCCC(N)C(=O)O~307	isoamyl nitrite~CC(C)CCON=O~~99	isovaline~CCC(C)(N)C(=O)O	5-aminovaleric acid~NCCCCC(=O)O~158	2-(methylamino)isobutyric acid~CNC(C)(C)C(=O)O~272	tert-butyl carbamate~CC(C)(C)OC(N)=O~106	o-(tetrahydro-2H-pyran-2-yl)hydroxylamine~NOC1CCCCO1	amyl nitrite~CCCCCON=O~~104	ethyl ethylcarbamate~CCNC(=O)OCC~~176	ethyl dimethylcarbamate~CCOC(=O)N(C)C~152	methyl 4-aminobutanoate~COC(=O)CCCN~74	N,N-dimethylglycine methyl ester~COC(=O)CN(C)C	N-propionylethanolamine~CCC(=O)NCCO~47	3-amino-2,2-dimethylpropanoic acid~CC(C)(CN)C(=O)O	isobutyl carbamate~CC(C)COC(N)=O~67~207	butyl carbamate~CCCCOC(N)=O~53~108	3-oxazolidineethanol~OCCN1CCOC1	5-hydroxypentanamide~NC(=O)CCCCO	2-dimethylamino-1,3-dioxolane~CN(C)C1OCCO1~~143	tert-pentyl nitrite~CCC(C)(C)ON=O	ethyl N-methoxyethanimidate~CCOC(C)=NOC	2-(propylamino)ethanoic acid~CCCNCC(=O)O	diethylcarbamic acid~CCN(CC)C(=O)O
C5H11NO2S	methionine~CSCCC(N)C(=O)O~281	penicillamine~CC(C)(S)C(N)C(=O)O~198
C5H11NO3	tert-butyl N-hydroxycarbamate~CC(C)(C)OC(=O)NO~58	N-(2-hydroxyethyl)lactamide~CC(O)C(=O)NCCO	methoxinine~COCCC(N)C(=O)O~253	3-hydroxy-l-valine~CC(C)(O)C(N)C(=O)O~205	N,N-bis(2-hydroxyethyl)formamide~O=CN(CCO)CCO	isopropyl(hydroxymethyl)carbamate~CC(C)OC(=O)NCO	ethyl methoxy(methyl)carbamate~CCOC(=O)N(C)OC	2-amino-3-methoxybutanoic acid~COC(C)C(N)C(=O)O
C5H11NO4	2-hydroxyethyl 2-hydroxyethylcarbamate~O=C(NCCO)OCCO~36	2-methoxyethyl (hydroxymethyl)carbamate~COCCOC(=O)NCO
C5H11NOS	temik oxime~CSC(C)(C)C=NO	o-propan-2-yl N-methylcarbamothioate~CNC(=S)OC(C)C	N-(2-mercaptoethyl)propionamide~CCC(=O)NCCS
C5H11NOS2	methyl (2s)-2-amino-4-hydroxybutanedithioate~CSC(=S)C(N)CCO~141
C5H11NS	2,2-dimethylthiazolidine~CC1(C)NCCS1~~145	2,2-dimethylpropanethioamide~CC(C)(C)C(=N)S~118	2-ethylthiazolidine~CCC1NCCS1~~172	3-methylbutanethioamide~CC(C)CC(N)=S~60
C5H11NS2	ditiocarb~CCN(CC)C(=S)S~144	preparation 23~CCSC(=S)N(C)C
C5H11NSSi	trimethylsilylmethylthiocyanate~C[Si](C)(C)CSC#N~~196
C5H11NSi	(trimethylsilyl)acetonitrile~C[Si](C)(C)CC#N
C5H11O3P	2-methoxy-4-methyl-1,3,2-dioxaphosphorinane~COP1OCCC(C)O1	2-propan-2-yloxy-1,3,2-dioxaphospholane~CC(C)OP1OCCO1
C5H11O4P	2-hydroxy-5,5-dimethyl-1,3,2~CC1(C)COP(=O)(O)OC1
C5H11P	phosphorinane~C1CCPCC1
C5H12	Pentane~CCCCC~-130~36	isopentane~CCC(C)C~-160~28	Neopentane~CC(C)(C)C~-16~10
C5H12N2	2-methylpiperazine~CC1CNCCN1~62~153	1-methylpiperazine~CN1CCNCC1~-6~135	homopiperazine~C1CNCCNC1~40~169	1-aminopiperidine~NN1CCCCC1~~147	2-(aminomethyl)pyrrolidine~NCC1CCCN1	acetone dimethylhydrazone~CC(C)=NN(C)C	butylmethyldiazene~CCCCN=NC	1,2,3,3-tetramethyl-1,2-diaziridine~CN1N(C)C1(C)C	propionaldehyde dimethylhydrazone~CCC=NN(C)C	N'-ethyl-N,N-dimethyl-methanimidamide~CCN=CN(C)C	1,2-dimethylpyrazolidine~CN1CCCN1C	N,N-dimethylazetidin-1-amine~CN(C)N1CCC1
C5H12N2O	butylmethylnitrosamine~CCCCN(C)N=O	tetramethylurea~CN(C)C(=O)N(C)C~-3~177	1,3-diethylurea~CCNC(=O)NCC~110~263	sec-butylurea~CCC(C)NC(N)=O~169	1,1-diethylurea~CCN(CC)C(N)=O~75	N-isobutylurea~CC(C)CNC(N)=O~94	tert-butylurea~CC(C)(C)NC(N)=O~177	N-ethyl-N-propan-2-yl-nitrous amide~CCN(N=O)C(C)C	pentanehydrazide~CCCCC(=O)NN~60	butylurea~CCCCNC(N)=O~96	n-butylformic hydrazide~CCCCN(N)C=O
C5H12N2O2	ornithine~NCCCC(N)C(=O)O~140	tert-butyl carbazate~CC(C)(C)OC(=O)NN~125	azaleucine~CN(C)CC(N)C(=O)O	N-ethyl-N-(1-methoxyethyl)nitrous amide~CCN(N=O)C(C)OC	3-(2-hydroxyethylamino)propanamide~NC(=O)CCNCCO	N-ethyl-N-(3-hydroxypropyl)nitrosamine~CCN(CCCO)N=O	N-nitroso-N-methyl-(4-hydroxybutyl)amine~CN(CCCCO)N=O	5-hydroxypentanehydrazide~NNC(=O)CCCCO
C5H12N2O2S	N,N'-bis(methoxymethyl)thiourea~COCNC(=S)NCOC
C5H12N2O3	1,3-bis(2-hydroxyethyl)urea~O=C(NCCO)NCCO~83	oxalysine~NCCOCC(N)C(=O)O	niea~CC(O)CN(CCO)N=O
C5H12N2S	tetramethylthiourea~CN(C)C(=S)N(C)C~77~245	N,N'-diethylthiourea~CCNC(=S)NCC~77~287	butylthiourea~CCCCNC(N)=S~79	3-ethyl-1,1-dimethylthiourea~CCNC(=S)N(C)C	3,4-dimethyl-1,3,4-thiadiazinane~CN1CCSCN1C
C5H12NO2P	N,N-dimethyl-1,3,2-dioxaphosphinan-2-amine~CN(C)P1OCCCO1
C5H12O	3-methyl-1-butanol~CC(C)CCO~-117~131	1-pentanol~CCCCCO~-78~138	2-methyl-1-butanol~CCC(C)CO~-70~128	2-pentanol~CCCC(C)O~-73~119	2-methyl-2-butanol~CCC(C)(C)O~-9~102	tert-butyl methyl ether~COC(C)(C)C~-109~55	3-methyl-2-butanol~CC(C)C(C)O~92~112	neopentyl alcohol~CC(C)(C)CO~55~112	1-methoxybutane~CCCCOC~-116~70	3-pentanol~CCC(O)CC~-70~123	1-ethoxypropane~CCCOCC~-127~63	sec-butyl methyl ether~CCC(C)OC~-100~65	1-methoxy-2-methyl-propane~COCC(C)C~~59	ethyl isopropyl ether~CCOC(C)C~112
C5H12O2	neopentyl glycol~CC(C)(CO)CO~129~207	2-isopropoxyethanol~CC(C)OCCO~-60~142	diethoxymethane~CCOCOCC~-66~86	2-propoxyethanol~CCCOCCO~-90~152	1-ethoxy-2-methoxyethane~CCOCCOC~~88	2,4-pentanediol~CC(O)CC(C)O~45~218	4-methoxybutan-1-ol~COCCCCO	ethoxypropanol~CCOC(O)CC	1,5-pentanediol~OCCCCCO~-20~241	3-ethoxy-1-propanol~CCOCCCO~160~161	1-methoxy-2-butanol~CCC(O)COC	trigonox tahp~CCC(C)(C)OO	2,2-dimethoxypropane~COC(C)(C)OC~-47~77	3-methyl-1,3-butanediol~CC(C)(O)CCO~~208	1,1-dimethoxypropane~CCC(OC)OC~~88	1,2-pentanediol~CCCC(O)CO~~210	3-methylbutane-1,2-diol~CC(C)C(O)CO~~206	2-methylbutane-1,2-diol~CCC(C)(O)CO~146~188	1-ethoxy-2-propanol~CCOCC(C)O~-100~131	2-methyl-1,3-butanediol~CC(O)C(C)CO~~200	3-methoxy-1-butanol~COC(C)CCO~-85~159	2-ethoxypropan-1-ol~CCOC(C)CO~~140	2-methylbutane-1,4-diol~CC(CO)CCO~~91	isobutoxymethanol~CC(C)COCO	2-methylbutane-2,3-diol~CC(O)C(C)(C)O~~175	1,3-dimethoxypropane~COCCCOC	1,2-dimethoxypropane~COCC(C)OC~~96	1,4-pentanediol~CC(O)CCCO~~202	2-ethylpropane-1,3-diol~CCC(CO)CO	pentyl hydroperoxide~CCCCCOO	3-pentyl hydroperoxide~CCC(CC)OO	1,3-pentanediol~CCC(O)CCO~107	2,3-pentanediol~CCC(O)C(C)O~~188	2-hydroperoxypentane~CCCC(C)OO
C5H12O2S	1-((2-hydroxyethyl)thio)propan-2-ol~CC(O)CSCCO	1,1-dimethoxy-2-(methylthio)ethane~COC(CSC)OC	3-ethylthio-1,2-propanediol~CCSCC(O)CO	2-ethanol 3-propanol sulfide~OCCCSCCO
C5H12O2S2	bis(2-hydroxyethylthio)methane~OCCSCSCCO
C5H12O2Si	(trimethylsilyl)acetic acid~C[Si](C)(C)CC(=O)O~41	trimethylsilyl acetate~CC(=O)O[Si](C)(C)C~-32~104	1,1-dimethoxysiletane~CO[Si]1(OC)CCC1
C5H12O3	2-(2-methoxyethoxy)ethanol~COCCOCCO~-70~194	trimethylolethane~CC(CO)(CO)CO~199	3-ethoxy-1,2-propanediol~CCOCC(O)CO~~222	tert-butylperoxymethanol~CC(C)(C)OOCO	trimethyl orthoacetate~COC(C)(OC)OC~~109	1,3-dimethoxy-2-propanol~COCC(O)COC~~169	1,1,2-trimethoxyethane~COCC(OC)OC	1,2,5-pentanetriol~OCCCC(O)CO~~190	2,3,4-pentanetriol~CC(O)C(O)C(C)O~~245	2-hydroxymethyl-1,3-butanediol~CC(O)C(CO)CO
C5H12O3S	3-(2-hydroxyethylthio)propane-1,2-diol~OCCSCC(O)CO
C5H12O3Si	vinyltrimethoxysilane~C=C[Si](OC)(OC)OC~~123
C5H12O4	pentaerythritol~OCC(CO)(CO)CO~258	3-(2-hydroxyethoxy)propane-1,2-diol~OCCOCC(O)CO	tetramethoxymethane~COC(OC)(OC)OC~-2~132
C5H12O5	xylitol~OCC(O)C(O)C(O)CO~96~380
C5H12OS	2-(propylthio)ethanol~CCCSCCO	4-(methylthio)butanol~CSCCCCO	3-mercapto-3-methylbutanol~CC(C)(S)CCO	2-(isopropylthio)ethanol~CC(C)SCCO	1-(ethylthio)-2-propanol~CCSCC(C)O
C5H12OS2	1,3-bis(methylthio)-2-propanol~CSCC(O)CSC
C5H12OSi	trimethyl(vinyloxy)silane~C=CO[Si](C)(C)C~~74	acetyltrimethylsilane~CC(=O)[Si](C)(C)C	trimethyl(oxiran-2-yl)silane~C[Si](C)(C)C1CO1
C5H12S	3-methyl-1-butanethiol~CC(C)CCS~~118	butyl methyl sulfide~CCCCSC~-98~123	1-pentanethiol~CCCCCS~-76~127	ethyl propyl sulfide~CCCSCC~-117~118	tert-butyl methyl sulfide~CSC(C)(C)C~-82~99	tert-amyl mercaptan~CCC(C)(C)S~~99	2-pentanethiol~CCCC(C)S~-169~113	ethyl isopropyl sulfide~CCSC(C)C~-122~107	neopentyl mercaptan~CC(C)(C)CS~~104	2-(methylthio)butane~CCC(C)SC	methyl isobutyl sulfide~CSCC(C)C~-109~113	3-methyl-2-butanethiol~CC(C)C(C)S~-127~110	2-methyl-1-butanethiol~CCC(C)CS~~116	3-pentanethiol~CCC(S)CC~-111~116
C5H12S2	3,5-dithiaheptane~CCSCSCC~103~184	ethyl n-propyl disulfide~CCCSSCC~-117~118	1,3-bis(methylthio)propane~CSCCCSC	1,5-pentanedithiol~SCCCCCS~-72	tert-butyl methyl disulfide~CSSC(C)(C)C	methyl n-butyl disulfide~CCCCSSC	2-methyl-3,4-dithiahexane~CCSSC(C)C~-122~107
C5H12S4	tetrakis(methylthio)methane~CSC(SC)(SC)SC~66
C5H12SSi	trimethyl(thiiran-2-yl)silane~C[Si](C)(C)C1CS1
C5H12Si	vinyltrimethylsilane~C=C[Si](C)(C)C~-132~55	1,1-dimethylsiletane~C[Si]1(C)CCC1~44~82
C5H13N	tert-amylamine~CCC(C)(C)N~-105~77	isopentylamine~CC(C)CCN~132	amylamine~CCCCCN~-51~105	n-butylmethylamine~CCCCNC~-75~91	2-pentanamine~CCCC(C)N~33~87	2-methylbutylamine~CCC(C)CN~~96	1,2-dimethylpropylamine~CC(C)C(C)N~-50~81	neopentylamine~CC(C)(C)CN~81~82	N-ethylisopropylamine~CCNC(C)C~~68	N-methylisobutylamine~CNCC(C)C~~68	3-aminopentane~CCC(N)CC~~89	N,N-diethylmethylamine~CCN(C)CC~-196~66	dimethyl-n-propylamine~CCCN(C)C~~65	N-methyl-tert-butylamine~CNC(C)(C)C~~59	N-methylbutan-2-amine~CCC(C)NC~~102	N-ethylpropylamine~CCCNCC~78~85	N,N-dimethylisopropylamine~CC(C)N(C)C~~66
C5H13N3	1,1,3,3-tetramethylguanidine~CN(C)C(=N)N(C)C~~53	1-amino-4-methylpiperazine~CN1CCN(N)CC1~~174	1,1,2,3-tetramethylguanidine~CN=C(NC)N(C)C
C5H13N3O2	N-(2-((2-aminoethyl)amino)ethyl)carbamic acid~NCCNCCNC(=O)O
C5H13N3S	N-(1,1-dimethylethyl)hydrazinecarbothioamide~CC(C)(C)N=C(S)NN~142
C5H13N5	1-(diaminomethylidene)-2-propan-2-ylguanidine~CC(C)N=C(N)N=C(N)N
C5H13NO	3-dimethylamino-1-propanol~CN(C)CCCO~146~164	1-dimethylamino-2-propanol~CC(O)CN(C)C~124~124	2-(isopropylamino)ethanol~CC(C)NCCO~128~169	valinol~CC(C)C(N)CO~32~184	2-amino-1-methoxybutane~CCC(N)COC	3-ethoxypropylamine~CCOCCCN~~135	2-(dimethylamino)propan-1-ol~CC(CO)N(C)C~~150	5-amino-1-pentanol~NCCCCCO~38~222	3-amino-2,2-dimethyl-1-propanol~CC(C)(CN)CO~99	(diethylamino)methanol~CCN(CC)CO	2-amino-1-pentanol~CCCC(N)CO	2-(propylamino)ethanol~CCCNCCO~~183	2-ethoxy-N-methylethanamine~CCOCCNC
C5H13NO2	N-methyldiethanolamine~CN(CCO)CCO~-21~245	methylaminoacetaldehyde dimethyl acetal~CNCC(OC)OC~-73~140	N,N-dimethylformamide dimethyl acetal~COC(OC)N(C)C~102~104	3-(dimethylamino)-1,2-propanediol~CN(C)CC(O)CO~~218	2-amino-2-ethyl-1,3-propanediol~CCC(N)(CO)CO~38~152	1-(2-hydroxyethylamino)propan-2-ol~CC(O)CNCCO	2-(2-methoxyethoxy)ethanamine~COCCOCCN
C5H13NOS	methioninol~CSCCC(N)CO~34
C5H13NOSi	N-(trimethylsilyl)acetamide~CC(=O)N[Si](C)(C)C~48
C5H13O2P	diethyl methylphosphonite~CCOP(C)OCC
C5H13O4P	pentyl dihydrogen phosphate~CCCCCOP(=O)(O)O
C5H14N2	N,N-dimethyl-1,3-propanediamine~CN(C)CCCN~-70~129	bis(dimethylamino)methane~CN(C)CN(C)C~-55~84	2-amino-1-dimethylaminopropane~CC(N)CN(C)C~~113	Cadaverine~NCCCCCN~12~178	N-(2-amino-1-methylethyl)-N,N-dimethylamine~CC(CN)N(C)C	N-ethyl-1,3-propanediamine~CCNCCCN~~156	N-isopropylethylenediamine~CC(C)NCCN~~136	N,N,N'-trimethylethylenediamine~CNCCN(C)C~~117	n-propylethylenediamine~CCCNCCN~~155	2,5-diazaheptane~CCNCCNC~~135	N,N'-dimethyl-1,3-propanediamine~CNCCCNC~194	2,2-dimethyl-1,3-propanediamine~CC(C)(CN)CN~~78	1,3-pentanediamine~CCC(N)CCN	N,N-dimethylpropanediamine~CCC(N)N(C)C	1,1-dimethyl-2-propan-2-ylhydrazine~CC(C)NN(C)C	ethyl trimethylhydrazine~CCN(C)N(C)C
C5H14N2O	N-(2-hydroxypropyl)ethylenediamine~CC(O)CNCCN~-50~155	N-(2-hydroxyethyl)-1,3-propanediamine~NCCCNCCO~6
C5H14O2Si	methyldiethoxysilane~CCO[SiH](C)OCC~98
C5H14O3SSi	2-(trimethoxysilyl)ethanethiol~CO[Si](CCS)(OC)OC
C5H14O3Si	ethyltrimethoxysilane~CC[Si](OC)(OC)OC~~123
C5H14O4Si	(methoxymethyl)trimethoxysilane~COC[Si](OC)(OC)OC
C5H14OSi	2-(trimethylsilyl)ethanol~C[Si](C)(C)CCO	(methoxymethyl)trimethylsilane~COC[Si](C)(C)C	trimethylethoxysilane~CCO[Si](C)(C)C~-83~76
C5H14P2	bis(dimethylphosphino)methane~CP(C)CP(C)C
C5H14SSi	(ethylthio)trimethylsilane~CCS[Si](C)(C)C
C5H14Si	ethyltrimethylsilane~CC[Si](C)(C)C~~63	pentylsilane~CCCCC[SiH3]
C5H15N3	N-(2-aminoethyl)-1,3-propanediamine~NCCCNCCN
C5H15NOSi	(2-aminoethoxy)trimethylsilane~C[Si](C)(C)OCCN~~134
C5H15NSi	N,N-dimethyltrimethylsilylamine~CN(C)[Si](C)(C)C~~86
C5H15O3PSi	dimethyl trimethylsilyl phosphite~COP(OC)O[Si](C)(C)C
C5H15P5	1,2,3,4,5-pentamethylpentaphospholane~CP1P(C)P(C)P(C)P1C
C5H16N2Si	1,2-dimethyl-2-trimethylsilylhydrazine~CNN(C)[Si](C)(C)C
C5H2N4	4,5-dicyanoimidazole~N#CC1=C(C#N)NC=N1~175
C5H2O3	cyclopent-4-ene-1,2,3-trione~O=C1C=CC(=O)C1=O~176
C5H2O5	croconic acid~O=C1C(=O)C(O)=C(O)C1=O~150
C5H3N	4,5-didehydropyridine~C1#CC=NC=C1
C5H3N3	pyrazinecarbonitrile~N#CC1=NC=CN=C1~20~87	1,1,1-ethanetricarbonitrile~CC(C#N)(C#N)C#N
C5H3N5	4,5-dicyano-2-aminoimidazole~N#CC1=C(C#N)NC(N)=N1
C5H3NO	2-furonitrile~N#CC1=CC=CO1~147	3-furonitrile~N#CC1=COC=C1~29
C5H3NS	3-cyanothiophene~N#CC1=CSC=C1~~204	2-thiophenecarbonitrile~N#CC1=CC=CS1~130~193
C5H4	1,3-pentadiyne~C#CC#CC~-38~55	1,2,3,4-pentatetraene~C=C=C=C=C	1,4-pentadiyne~C#CCC#C
C5H4N2	pyrrole-2-carbonitrile~N#CC1=CC=CN1
C5H4N2O	pyrazine-2-carbaldehyde~O=CC1=NC=CN=C1~32
C5H4N2O2	pyrazinoic acid~O=C(O)C1=NC=CN=C1~225	pyrimidine-4-carboxylic acid~O=C(O)C1=NC=NC=C1~238
C5H4N2O3	2,5-dihydro-2,5-dioxo-1H-pyrrole-1-carboxamide~N=C(O)N1C(=O)C=CC1=O~158	5-formyluracil~O=CC1=CNC(=O)NC1=O
C5H4N4	purine~C1=NC=C2NC=NC2=N1~216	4-amino-5-cyanopyrimidine~N#CC1=CNC=NC1=N~250	tetrazaindene~C1=CC2=NNN=C2N=C1	1H-1,2,3-triazlo(4,5-c)pyridine~C1=CC2=NNN=C2C=N1	pyridotetrazole~C1=CC2=NN=NN2C=C1	(1,2,4)triazolo(1,5-a)pyrazine~C1=CN2N=CN=C2C=N1	(1,2,4)triazolo(1,5-a)pyrimidine~C1=CN2N=CN=C2N=C1~142	1,2,4-triazolo(4,3-a)pyrimidine~C1=CN2C=NN=C2N=C1~212
C5H4N4O	allopurinol~O=C1N=CN=C2NNC=C12~350	hypoxanthine~O=C1N=CNC2=C1NC=N2~150	1-hydroxy-7-azabenzotriazole~ON1N=NC2=CC=CN=C21~216	purine 3-oxide~ON1C=NC=C2N=CN=C21
C5H4N4S	6-mercaptopurine~S=C1N=CNC2=C1NC=N2	tisopurine~S=C1N=CN=C2NNC=C12
C5H4O	2,4-cyclopentadien-1-one~O=C1C=CC=C1~97
C5H4O2	2-furaldehyde~O=CC1=CC=CO1~-38~162	2H-pyran-2-one~O=C1C=CC=CO1~8~208	protoanemonin~C=C1C=CC(=O)O1~~45	4H-pyran-4-one~O=C1C=COC=C1~32~212	3-furaldehyde~O=CC1=COC=C1~149	4-cyclopentene-1,3-dione~O=C1C=CC(=O)C1~37~60
C5H4O2S	2-thiophenecarboxylic acid~O=C(O)C1=CC=CS1~128~262	thiophene-3-carboxylic acid~O=C(O)C1=CSC=C1~140
C5H4O3	citraconic anhydride~CC1=CC(=O)OC1=O~6~214	2-furoic acid~O=C(O)C1=CC=CO1~130~231	itaconic anhydride~C=C1CC(=O)OC1=O~68	3-furoic acid~O=C(O)C1=COC=C1~122~290	3-hydroxy-2H-pyran-2-one~O=C1OC=CC=C1O~94	pyromeconic acid~O=C1C=COC=C1O~118	4,5-dimethylene-1,3-dioxolan-2-one~C=C1OC(=O)OC1=C	oxabicyclohexanedione~O=C1OC(=O)C2CC12
C5H4OS	2-thiophenecarboxaldehyde~O=CC1=CC=CS1~150~199	3-thiophenecarboxaldehyde~O=CC1=CSC=C1~~87	4H-thiopyran-4-one~O=C1C=CSC=C1~110	4H-pyran-4-thione~S=C1C=COC=C1~49
C5H4S	2,4-cyclopentadiene-1-thione~S=C1C=CC=C1
C5H4S2	4H-thiopyran-4-thione~S=C1C=CSC=C1~47
C5H5N	Pyridine~C1=CC=NC=C1~-42~115	1-cyano butadiene~C=CC=CC#N~-60~136	4-cyano-1-butyne~C#CCCC#N	1-methylcycloprop-2-ene-1-carbonitrile~CC1(C#N)C=C1
C5H5N3O	pyrazinamide~NC(=O)C1=NC=CN=C1~190	formamidopyrimidine~O=CNC1=NC=CC=N1
C5H5N3O2	3-aminopyrazine-2-carboxylic acid~NC1=NC=CN=C1C(=O)O~210	3-hydroxypyrazine-2-carboxamide~NC(=O)C1=NC=CNC1=O
C5H5N3S	2-pyrazinecarbothioamide~N=C(S)C1=NC=CN=C1~196
C5H5N5	2-aminopurine~NC1=NC=C2NC=NC2=N1~278	pyrazoloadenine~NC1=C2C=NNC2=NC=N1~354	7-aminopyrazolo(4,3-d)-pyrimidine~NC1=C2NN=CC2=NC=N1	Adenine~NC1=C2N=CNC2=NC=N1
C5H5N5O	Guanine~NC1=NC2=C(N=CN2)C(=O)N1
C5H5NO	2-hydroxypyridine~O=C1C=CC=CN1~106~280	4-hydroxypyridine~O=C1C=CNC=C1~148~257	pyrrole-2-carboxaldehyde~O=CC1=CC=CN1~46~218	3-hydroxypyridine~OC1=CC=CN=C1~129
C5H5NO2	mecrylate~C=C(C#N)C(=O)OC~-40	pyrrole-3-carboxylic acid~O=C(O)C1=CNC=C1~162	2-pyridinol-1-oxide~O=C1C=CC=CN1O~150	2,3-dihydroxypyridine~O=C1NC=CC=C1O~248	1-cyanovinyl acetate~C=C(C#N)OC(C)=O	2,4-dihydroxypyridine~O=C1C=C(O)C=CN1~278	pyrrole-2-carboxylic acid~O=C(O)C1=CC=CN1~191	N-methylmaleimide~CN1C(=O)C=CC1=O~67	2,6-dihydroxypyridine~O=C1C=CC=C(O)N1~202	2-furamide~NC(=O)C1=CC=CO1~142	4-hydroxypyridine 1-oxide~O=C1C=CN(O)C=C1~240	1-cyanocyclopropanecarboxylic acid~N#CC1(C(=O)O)CC1~136	2-furaldehyde oxime~ON=CC1=CC=CO1~76	methyl (e)-3-cyanoprop-2-enoate~COC(=O)C=CC#N
C5H5NO2S	4-methylthiazole-5-carboxylic acid~CC1=C(C(=O)O)SC=N1~280	3-isothiocyanatooxolan-2-one~O=C1OCCC1N=C=S
C5H5NO3	5-methylisoxazole-4-carboxylic acid~CC1=C(C(=O)O)C=NO1~146	3-methyl-5-isoxazolecarboxylic acid~CC1=NOC(C(=O)O)=C1~210	ethanoyl 2-cyanoethanoate~CC(=O)OC(=O)CC#N
C5H5NO4	methyl 3-hydroxyisoxazole-5-carboxylate~COC(=O)C1=CC(=O)NO1
C5H5NOS	pyrithione~ON1C=CC=CC1=S~70	N-(thiophen-2-ylmethylidene)hydroxylamine~ON=CC1=CC=CS1~128	2-acetylthiazole~CC(=O)C1=NC=CS1	2-thiophenecarboxamide~NC(=O)C1=CC=CS1~182	crotonyl isothiocyanate~CC=CC(=O)N=C=S
C5H5NS	2-mercaptopyridine~S=C1C=CC=CN1~130	4-mercaptopyridine~S=C1C=CNC=C1~177	pyridine-3-thiol~SC1=CC=CN=C1~79
C5H5NS2	2-thiophenecarbothioamide~NC(=S)C1=CC=CS1~110
C5H6	2-methyl-1-buten-3-yne~C#CC(=C)C~-113~33	propenylacetylene~C#CC=CC~~46	cyclopropylacetylene~C#CC1CC1~294	cyclopentadiene~C1=CCC=C1~-97~41	1-penten-3-yne~C=CC#CC~~59	pent-1-en-4-yne~C#CCC=C~~42	1,2,4-pentatriene~C=C=CC=C	1,2,3-pentatriene~C=C=C=CC	3-methylidenecyclobutene~C=C1C=CC1
C5H6N2	4-aminopyridine~NC1=CC=NC=C1~159~273	2-aminopyridine~NC1=CC=CC=N1~58~211	1-vinylimidazole~C=CN1C=CN=C1	3-aminopyridine~NC1=CC=CN=C1~64~252	glutaronitrile~N#CCCCC#N~-29~286	2-methylpyrazine~CC1=NC=CN=C1~-29~129	4-methylpyrimidine~CC1=NC=NC=C1~32~142	3-methylpyridazine~CC1=CC=CN=N1~184~214	dimethylmalononitrile~CC(C)(C#N)C#N~32~170	5-methylpyrimidine~CC1=CN=CN=C1~30~153	2-methylpyrimidine~CC1=NC=CC=N1~-4~138	4-methylpyridazine~CC1=CN=NC=C1
C5H6N2O	6-methyl-3(2H)-pyridazinone~CC1=NN=C(O)C=C1~138	3-methyl-2(1H)-pyrazinone~CC1=NC=CNC1=O~151	4-hydroxy-6-methylpyrimidine~CC1=CC(=O)N=CN1~211	4-pyrimidinemethanol~OCC1=NC=NC=C1~77	3-amino-2-hydroxypyridine~NC1=CC=CNC1=O~129	6-aminopyridin-2-ol~NC1=CC=CC(=O)N1	2-amino-3-hydroxypyridine~NC1=NC=CC=C1O~168	5-amino-2-hydroxypyridine~NC1=CNC(=O)C=C1	1-acetylimidazole~CC(=O)N1C=CN=C1~104	2-methoxypyrazine~COC1=NC=CN=C1~~61	1-methylimidazole-2-carbaldehyde~CN1C=CN=C1C=O	4-pyrimidinamine 1-oxide~N=C1C=CN(O)C=C1~229	2-aminopyridine N-oxide~N=C1C=CC=CN1O	1-methyl-2(1H)-pyrimidinone~CN1C=CC=NC1=O	pyrrole-2-carboxaldoxime~ONC=C1C=CC=N1	2-methoxypyrimidine~COC1=NC=CC=N1
C5H6N2O2	Thymine~CC1=CNC(=O)NC1=O~325	6-methyluracil~CC1=CC(=O)NC(=O)N1~275	furan-2-carbohydrazide~NNC(=O)C1=CC=CO1~77~159	3-methyluracil~CN1C(=O)C=CNC1=O~224	1-methyl-3,6-pyridazinedione~CN1NC(=O)C=CC1=O~244	1-methyluracil~CN1C=CC(=O)NC1=O~237	4,6-dihydroxy-2-methylpyrimidine~CC1=NC(O)=CC(=O)N1~47	N-hydroxy-2-furancarboximidamide~NC(=NO)C1=CC=CO1
C5H6N2O2S	ethyl 1,2,3-thiadiazole-4-carboxylate~CCOC(=O)C1=CSN=N1~86	2-amino-4-thiazoleacetic acid~NC1=NC(CC(=O)O)=CS1	1-acetyl-2-thiohydantoin~CC(=O)N1CC(=O)NC1=S~179	2-mercapto-1-methylimidazole-5-carboxylic acid~CN1C(=S)NC=C1C(=O)O	3-methoxy-4-isothiazolecarboxamide~COC1=NSC=C1C(=N)O~166	N,N'-dimethylimidazolidine-2-thione-4,5-dione~CN1C(=O)C(=O)N(C)C1=S
C5H6N2O3	5-hydroxymethyluracil~O=C1NC=C(CO)C(=O)N1~198	ethyl cyanoglyoxylate-2-oxime~CCOC(=O)C(C#N)=NO~129
C5H6N2OS	methylthiouracil~CC1=CC(=O)NC(=S)N1~330	2-methylthiopyrimidin-4-ol~CSC1=NC=CC(=O)N1~199	5-methyl-2-thiouracil~CC1=CNC(=S)NC1=O~330	thiophene-2-carbohydrazide~NNC(=O)C1=CC=CS1~142	2-acetamidothiazole~CC(=O)NC1=NC=CS1~208	3-aminothiophene-2-carboxamide~NC(=O)C1=C(N)C=CS1~121
C5H6N2S	2-(methylthio)pyrazine~CSC1=NC=CN=C1~46	2-(methylthio)pyrimidine~CSC1=NC=CC=N1	3-aminopyridine-2(1H)-thione~NC1=CC=CNC1=S
C5H6N2S2	6-methylpyrimidine-2,4-dithiol~CC1=CC(=S)NC(=S)N1~240	1,3-diisothiocyanatopropane~S=C=NCCCN=C=S
C5H6N4O	3-nitrosopyridine-2,6-diamine~NC1=NC(N)=C(N=O)C=C1	N-(pyrimidin-2-ylamino)formamide~O=CNNC1=NC=CC=N1
C5H6O	2-cyclopenten-1-one~O=C1C=CCC1~~136	2-methylfuran~CC1=CC=CO1~-91~64	1-methoxybut-1-en-3-yne~C#CC=COC	3-cyclopenten-1-one~O=C1CC=CC1~65~134	3-methylfuran~CC1=COC=C1~~66	4-penten-2-yn-1-ol~C=CC#CCO	pent-2-en-4-yn-1-ol~C#CC=CCO	2-pentyn-4-one~CC#CC(C)=O	pent-1-yn-3-one~C#CC(=O)CC	4-pentyne-2-one~C#CCC(C)=O	vinyl allenyl ether~C=C=COC=C	pent-2-ynal~CCC#CC=O	3-methylbuta-1,2-dien-1-one~CC(C)=C=C=O	1,4-cyclopentadien-1-ol~OC1=CCC=C1	1,3-cyclopentadien-1-ol~OC1=CC=CC1	4H-pyran~C1=COC=CC1~~80	2,4-cyclopentadien-1-ol~OC1C=CC=C1
C5H6O2	furfuryl alcohol~OCC1=CC=CO1~-14~168	2-penten-4-olide~CC1C=CC(=O)O1~-17~209	angelica lactone~CC1=CCC(=O)O1~18	3-methylideneoxolan-2-one~C=C1CCOC1=O~~58	3-furanmethanol~OCC1=COC=C1~~80	2,4-pentadienoic acid~C=CC=CC(=O)O~79	ethyl propiolate~C#CC(=O)OCC~160	5-methylideneoxolan-2-one~C=C1CCC(=O)O1	1,3-cyclopentanedione~O=C1CCC(=O)C1~177	3-methyl-2(5H)-furanone~CC1=CCOC1=O	vinyl acrylate~C=COC(=O)C=C~93	4-pentynoic acid~C#CCCC(=O)O~55~98	propargyl acetate~C#CCOC(C)=O~~124	methyl 2-butynoate~CC#CC(=O)OC	2-hydroxycyclopent-2-en-1-one~O=C1CCC=C1O~52	methyl buta-2,3-dienoate~C=C=CC(=O)OC	4,5-bis(methylene)-1,3-dioxolane~C=C1OCOC1=C	1-hydroxy-2-pentyne-4-one~CC(=O)CC#CO	5,6-dihydro-2H-pyran-2-one~O=C1C=CCCO1	2-methoxyfuran~COC1=CC=CO1~~110	3-hydroxycyclopent-2-en-1-one~O=C1C=C(O)CC1	2-pentynoic acid~CCC#CC(=O)O~50	3-pentynoic acid~CC#CCC(=O)O	4,5-epoxy-2-pentenal~O=CC=CC1CO1	1,3-dioxepin~C1=COCOC=C1
C5H6O2S	4,5-dimethyl-1,3-dioxole-2-thione~CC1=C(C)OC(=S)O1
C5H6O3	methylsuccinic anhydride~CC1CC(=O)OC1=O~37~221	glutaric anhydride~O=C1CCCC(=O)O1~56~287	4-vinyl-1,3-dioxolan-2-one~C=CC1COC(=O)O1	4-hydroxy-5-methyl-3-furanone~CC1=C(O)C(=O)CO1~128	4,5-dimethyl-1,3-dioxol-2-one~CC1=C(C)OC(=O)O1	methyltetronic acid~CC1OC(=O)C=C1O	5-oxooxolane-2-carbaldehyde~O=CC1CCC(=O)O1	2-(hydroxymethyl)-2H-furan-5-one~O=C1C=CC(CO)O1	4-methoxy-2(5H)-furanone~COC1=CC(=O)OC1	4-(oxiran-2-yl)oxetan-2-one~O=C1CC(C2CO2)O1	4-oxopent-2-enoic acid~CC(=O)C=CC(=O)O	reductic acid~O=C1CCC(O)=C1O~212	2,3,4-pentanetrione~CC(=O)C(=O)C(C)=O
C5H6O4	citraconic acid~CC(=CC(=O)O)C(=O)O~83~172	itaconic acid~C=C(CC(=O)O)C(=O)O~166	glutaconic acid~O=C(O)C=CCC(=O)O	5-oxotetrahydrofuran-2-carboxylic acid~O=C1CCC(C(=O)O)O1~68	1,1-cyclopropanedicarboxylic acid~O=C(O)C1(C(=O)O)CC1~140	cyclopropane-1,2-dicarboxylic acid~O=C(O)C1CC1C(=O)O	acetylpyruvic acid~CC(=O)CC(=O)C(=O)O~100
C5H6O5	2-ketoglutaric acid~O=C(O)CCC(=O)C(=O)O~116	1,3-acetonedicarboxylic acid~O=C(O)CC(=O)CC(=O)O~138
C5H6OS	furfuryl mercaptan~SCC1=CC=CO1~158	2-thiophenemethanol~OCC1=CC=CS1~29~207	3-thienylmethanol~OCC1=CSC=C1	2-methyl-3-furanthiol~CC1=C(S)C=CO1	5-methyl-2(5H)-thiophenone~CC1C=CC(=O)S1	3-methoxythiophene~COC1=CSC=C1~50	2-methoxythiophene~COC1=CC=CS1	2-furylmethylsulfide~CSC1=CC=CO1	3-methyl-3H-thiophen-2-one~CC1C=CSC1=O	5-methylfuran-2-thiol~CC1=CC=C(S)O1	2H-thiopyran-3(4H)-one~O=C1CC=CSC1
C5H6OS2	4,5-dimethyl-1,3-dithiol-2-one~CC1=C(C)SC(=O)S1
C5H6S	3-methylthiophene~CC1=CSC=C1~-69~115	2-methylthiophene~CC1=CC=CS1~-63~112	1-methylthio-3-buten-1-yne~C=CC#CSC	4-methylthio-3-buten-1-yne~C#CC=CSC	4H-thiopyran~C1=CSC=CC1
C5H6S2	2-thiophenemethanethiol~SCC1=CC=CS1~~182	2-(methylthio)thiophene~CSC1=CC=CS1	2-methylthiophene-3-thiol~CC1=C(S)C=CS1	3-(methylthio)thiophene~CSC1=CSC=C1	5-methylthiophene-2-thiol~CC1=CC=C(S)S1
C5H7N	2-pentenenitrile~CCC=CC#N~~145	3-methyl-2-butenenitrile~CC(C)=CC#N~~141	2-methyl-2-butenenitrile~CC=C(C)C#N~~138	2-methyl-1H-pyrrole~CC1=CC=CN1~-36~148	1-methylpyrrole~CN1C=CC=C1~-56~113	4-pentenenitrile~C=CCCC#N~138~140	2-methyl-3-butenenitrile~C=CC(C)C#N~~126	methallyl cyanide~C=C(C)CC#N~-70~136	3-methylpyrrole~CC1=CNC=C1~-48~143	1,4-dihydropyridine~C1=CNC=CC1	3-pentenenitrile~CC=CCC#N	cyclopropylacetonitrile~N#CCC1CC1	cyclobutanecarbonitrile~N#CC1CCC1~~148	1-methylcyclopropane-1-carbonitrile~CC1(C#N)CC1
C5H7N3	3,4-diaminopyridine~NC1=C(N)C=NC=C1~219	2-amino-4-methylpyrimidine~CC1=NC(N)=NC=C1~160	imidazolepyrazole~C1=CC2=NCCN2N1~68	2,6-diaminopyridine~NC1=CC=CC(N)=N1~122~285	2-hydrazinopyridine~NNC1=CC=CC=N1~47	2,3-diaminopyridine~NC1=CC=CN=C1N~121	2,5-diaminopyridine~NC1=CN=C(N)C=C1~110	2-amino-3-methylpyrazine~CC1=NC=CN=C1N~174	6-methylpyrimidin-4-amine~CC1=CC(N)=NC=N1~197	2-amino-5-methylpyrimidine~CC1=CN=C(N)N=C1	N-methylpyrimidin-4-amine~CNC1=NC=NC=C1	2,2'-(methylimino)diacetonitrile~CN(CC#N)CC#N	4,6-dimethyl-1,2,3-triazine~CC1=CC(C)=NN=N1	4,5-dimethyl-1,2,3-triazine~CC1=C(C)N=NN=C1	5,6-dimethyl-1,2,4-triazine~CC1=NC=NN=C1C	3,5-dimethyl-1,2,4-triazine~CC1=NC(C)=NN=C1
C5H7N3O	5-methylcytosine~CC1=C(N)NC(=O)N=C1~270	2-amino-4-hydroxy-6-methylpyrimidine~CC1=CC(=O)N=C(N)N1~300	6-amino-2-methylpyrimidin-4-ol~CC1=NC(=O)C=C(N)N1~290	4-amino-6-methoxypyrimidine~COC1=NC=NC(N)=C1~150	1-methylcytosine~CN1C=CC(N)=NC1=O~278	6-amino-1-methylpyrimidin-2-one~CN1C(=O)N=CC=C1N	3-methylpyrazole-1-carboxamide~CC1=NN(C(N)=O)C=C1~128	4-amino-2-hydroxy-6-methylpyrimidine~CC1=CC(N)=NC(=O)N1
C5H7N3O2	5-hydroxymethylcytosine~NC1=C(CO)C=NC(=O)N1	5-amino-6-methylpyrimidine-2,4-diol~CC1=C(N)C(=O)NC(=O)N1~273	2-amino-4,6-dihydroxy-5-methylpyrimidine~CC1=C(O)N=C(N)NC1=O	5-hydroxy-2-methyl-1H-imidazole-4-carboxamide~CC1=NC(O)=C(C(N)=O)N1
C5H7N3OS	N'-(4-methyl-1,3-thiazol-2-yl)formic hydrazide~CC1=CSC(NNC=O)=N1
C5H7N3S	3-amino-4-mercapto-6-methylpyridazine~CC1=CC(=S)C(N)=NN1
C5H7NO	furfurylamine~NCC1=CC=CO1~-70~146	1-cyano-2-hydroxy-3-butene~C=CC(O)CC#N	3,5-dimethylisoxazole~CC1=CC(C)=NO1~144	2,4-dimethyloxazole~CC1=COC(C)=N1~~108	3-ethoxyacrylonitrile~CCOC=CC#N	4,5-dimethyloxazole~CC1=C(C)OC=N1~112~132	2,5-dimethyloxazole~CC1=CN=C(C)O1~118	2-(1-hydroxyethyl)acrylonitrile~C=C(C#N)C(C)O
C5H7NO2	ethyl cyanoacetate~CCOC(=O)CC#N~-26~216	3,4-dehydro-l-proline~O=C(O)C1C=CCN1	methyl 3-cyanopropanoate~COC(=O)CCC#N	N-methylsuccinimide~CN1C(=O)CCC1=O~71~234	(3-methylisoxazol-5-yl)methanol~CC1=NOC(CO)=C1~130	glutarimide~O=C1CCCC(=O)N1~152	3-methyl-pyrrolidine-2,5-dione~CC1CC(=O)NC1=O	methyl cyanopropanoate~COC(=O)C(C)C#N	4-cyanobutanoic acid~N#CCCCC(=O)O~45	1-cyanoethyl acetate~CC(=O)OC(C)C#N
C5H7NO2S	ethyl isothiocyanatoacetate~CCOC(=O)CN=C=S~~215	ethyl 2-thiocyanatoethanoate~CCOC(=O)CSC#N	3-ethyl-2-thioxo-4-oxazolidinone~CCN1C(=O)COC1=S~40	methyl 3-isothiocyanatopropanoate~COC(=O)CCN=C=S
C5H7NO3	pyroglutamic acid~O=C1CCC(C(=O)O)N1~162	dimethadione~CC1(C)OC(=O)NC1=O~76	ethyl isocyanatoacetate~CCOC(=O)CN=C=O~~66	2-acetamidoacrylic acid~C=C(NC(C)=O)C(=O)O~199	4-acetoxy-2-azetidinone~CC(=O)OC1CC(=O)N1~~81	3-acetyl-2-oxazolidinone~CC(=O)N1CCOC1=O~64	1-carboxycyclopropanecarboxamide~NC(=O)C1(C(=O)O)CC1~188	4-(methylamino)-4-oxobut-2-enoic acid~CNC(=O)C=CC(=O)O~154	4-methylmorpholine-3,5-dione~CN1C(=O)COCC1=O~78
C5H7NO4	acrylamidoglycolic acid~C=CC(=O)NC(O)C(=O)O	tada~O=C(O)C1CC(C(=O)O)N1
C5H7NOS	epigoitrin~C=CC1CNC(=S)O1~50	1-methyl-5-thioxopyrrolidin-2-one~CN1C(=O)CCC1=S~53	2-acetyl-2-thiazoline~CC(=O)C1=NCCS1	4,5-dimethyl-1,3-oxazole-2-thiol~CC1=C(C)OC(=S)N1
C5H7NOS2	3-ethylrhodanine~CCN1C(=O)CSC1=S~36	5,5-dimethylrhodanine~CC1(C)SC(=S)NC1=O~129
C5H7NS	2-thiophenemethylamine~NCC1=CC=CS1~~77	2,4-dimethylthiazole~CC1=CSC(C)=N1~272	thiiranepropanenitrile~N#CCCC1CS1	4,5-dimethylthiazole~CC1=C(C)SC=N1~84~158	2,5-dimethylthiazole~CC1=CN=C(C)S1~~153	2-ethylthiazole~CCC1=NC=CS1	4-isothiocyanatobut-1-ene~C=CCCN=C=S	4,5-dimethylisothiazole~CC1=C(C)SN=C1
C5H7NS2	4,5-dimethyl-thiazole-2-thiol~CC1=C(C)SC(=S)N1~41	3,4-dimethyl-1,3-thiazole-2-thione~CC1=CSC(=S)N1C~119
C5H8	1,3-pentadiene~C=CC=CC~-87~42	Isoprene~C=CC(=C)C~-146~34	1,1-dimethylallene~C=C=C(C)C~-114~41	1-pentyne~C#CCCC~-106~40	3-methylbut-1-yne~C#CC(C)C~-90~28	ethenylcyclopropane~C=CC1CC1~-113~40	1,2-pentadiene~C=C=CCC~-137~44	2-pentyne~CC#CCC~-109~56	2,3-pentadiene~CC=C=CC~-126~48	1,4-pentadiene~C=CCC=C~-148~26	housane~C1CC2CC12~~46	cyclopentene~C1=CCCC1~-135~44	spiropentane~C1CC12CC2~-107~39	methylenecyclobutane~C=C1CCC1~-135~42	1,2-dimethyl cyclopropene~CC1=C(C)C1~~39	1-methyl-2-methylidene-cyclopropane~C=C1CC1C	3,3-dimethylcyclopropene~CC1(C)C=C1~~14	ethylidenecyclopropane~CC=C1CC1	1-methylcyclobutene~CC1=CCC1~58
C5H8N2	1,2-dimethylimidazole~CC1=NC=CN1C~40~206	3,5-dimethylpyrazole~CC1=CC(C)=NN1~108~218	1-(2-cyanoethyl)aziridine~N#CCCN1CC1	2,4-dimethylimidazole~CC1=CN=C(C)N1~92~267	1,3-dimethylpyrazole~CC1=NN(C)C=C1~~137	2-vinyl-4,5-dihydro-1H-imidazole~C=CC1=NCCN1~49	3-dimethylaminoacrylonitrile~CN(C)C=CC#N	3,4-dimethyl-1H-pyrazole~CC1=C(C)NN=C1~56	2-ethylimidazole~CCC1=NC=CN1~62~272	1-ethylimidazole~CCN1C=CN=C1~~208	1,4-dimethylpyrazole~CC1=CN(C)N=C1	pyrrolidine-1-carbonitrile~N#CN1CCCC1	1-ethylpyrazole~CCN1C=CC=N1	1,5-dimethyl-1H-pyrazole~CC1=CC=NN1C~~150	1,4-dimethylimidazole~CC1=CN(C)C=N1~~194	1,5-dimethylimidazole~CC1=CN=CN1C~~221
C5H8N2O	4-hydroxymethyl-5-methylimidazole~CC1=C(CO)N=CN1~136	bisethyleneurea~O=C(N1CC1)N1CC1~38	N-nitroso-1,2,3,6-tetrahydropyridine~O=NN1CC=CCC1	1-(2-hydroxyethyl)imidazole~OCCN1C=CN=C1~39	5-amino-3,4-dimethylisoxazole~CC1=NOC(N)=C1C~125	1-nitroso-3,4-dihydro-2H-pyridine~O=NN1C=CCCC1	4-morpholinecarbonitrile~N#CN1CCOCC1
C5H8N2O2	dihydrothymine~CC1CNC(=O)NC1=O~260	5,6-dihydro-6-methyluracil~CC1CC(=O)NC(=O)N1~218	5,5-dimethylhydantoin~CC1(C)NC(=O)NC1=O~176	1-nitroso-4-piperidone~O=NN1CCC(=O)CC1	N-(2-cyanoethyl)glycine~N#CCCNCC(=O)O~190	ethyl (cyanomethyl)carbamate~CCOC(=O)NCC#N~145	ethyl cyanomethylcarbamate~CCOC(=O)N(C)C#N	1,3-dimethylimidazolidine-2,4-dione~CN1CC(=O)N(C)C1=O	1-ethylimidazolidine-2,4-dione~CCN1CC(=O)NC1=O~104
C5H8N2O3	N-(acetylcarbamoyl)acetamide~CC(=O)NC(=O)NC(C)=O~154	1-nitroso-l-proline~O=NN1CCCC1C(=O)O~101	N-(aminocarbonyl)-3-oxobutyramide~CC(=O)CC(=O)NC(N)=O~146
C5H8N2S	1,3-dimethylimidazole-2(3H)-thione~CN1C=CN(C)C1=S	1,2-dimethylpyrazole-3-thione~CN1C=CC(=S)N1C
C5H8N2S2	5,5-dimethyl-2,4-dithiohydantoin~CC1(C)NC(=S)NC1=S
C5H8N4	3-amino-5,6-dimethyl-1,2,4-triazine~CC1=C(C)N=C(N)N=N1~210
C5H8N4O	2-amino-4-methoxy-6-methyl-1,3,5-triazine~COC1=NC(C)=NC(N)=N1~256
C5H8N4S	4,6-diamino-2-methylmercaptopyrimidine~CSC1=NC(N)=CC(N)=N1~188	4,5-diamino-6-methyl-2-thiopyrimidine~CC1=C(N)C(N)=NC(=S)N1
C5H8O	2-methyl-3-butyn-2-ol~C#CC(C)(C)O~3~106	tiglic aldehyde~CC=C(C)C=O~~114	2-pentenal~CCC=CC=O~140	3,4-dihydro-2H-pyran~C1=COCCC1~-70~86	isopropenyl methyl ketone~C=C(C)C(C)=O~-54~97	3-methyl-2-butenal~CC(C)=CC=O~-20~134	cyclopropyl methyl ketone~CC(=O)C1CC1~-68~111	2-ethylacrolein~C=C(C=O)CC~~92	cyclopentene oxide~C1CC2OC2C1~136	cyclopentanone~O=C1CCCC1~-52~130	3-penten-2-one~CC=CC(C)=O~~122	2,3-dihydro-5-methylfuran~CC1=CCCO1~~82	ethyl vinyl ketone~C=CC(=O)CC~60~103	2-methyl-2-vinyloxirane~C=CC1(C)CO1~~79	allyl vinyl ether~C=CCOC=C~-104~66	(2-methylenecyclopropyl)methanol~C=C1CC1CO	3,6-dihydro-2H-pyran~C1=CCOCC1~~95	4-methyl-2,3-dihydrofuran~CC1=COCC1	4-pentyn-2-ol~C#CCC(C)O~~128	1-methoxy-1,3-butadiene~C=CC=COC~-59~92	4-pentyn-1-ol~C#CCCCO~~150	2-pentyn-1-ol~CCC#CCO~-50~150	3-pentyn-2-ol~CC#CC(C)O	cyclobutanecarbaldehyde~O=CC1CCC1~~117	4-pentenal~C=CCCC=O~-90~104	1-pentyn-3-ol~C#CC(O)CC~~125	2-methoxy-1,3-butadiene~C=CC(=C)OC~~74	pent-3-enal~CC=CCC=O~~106	2,4-pentadien-1-ol~C=CC=CCO	1,4-pentadien-3-ol~C=CC(O)C=C~~116	2-cyclopenten-1-ol~OC1C=CCC1~-58~140	1-ethoxyprop-1-yne~CC#COCC	1-propenylvinylether~C=COC=CC	2-methylideneoxolane~C=C1CCCO1~~98	3-pentyn-1-ol~CC#CCCO~~154	1-methoxybut-2-yne~CC#CCOC~~100	propargylethyl ether~C#CCOCC
C5H8O2	methyl methacrylate~C=C(C)C(=O)OC~-48~101	tiglic acid~CC=C(C)C(=O)O~64~198	glutaraldehyde~O=CCCCC=O~-14~176	ethyl acrylate~C=CC(=O)OCC~-71~99	3,3-dimethylacrylic acid~CC(C)=CC(=O)O~70~197	gamma-valerolactone~CC1CCC(=O)O1~-31~208	delta-valerolactone~O=C1CCCCO1~-10~228	methyl crotonate~CC=CC(=O)OC~-42~119	2,4-pentanedione~CC(=O)CC(C)=O~-18~141	pivalolactone~CC1(C)COC1=O~-13	tetrahydro-4H-pyran-4-one~O=C1CCOCC1~~166	3-methyl-3-butenoic acid~C=C(C)CC(=O)O~20	2-methyltetrahydrofuran-3-one~CC1OCCC1=O~~139	2-ethylacrylic acid~C=C(CC)C(=O)O~~180	3-methyldihydrofuran-2(3H)-one~CC1CCOC1=O~~200	isopropenyl acetate~C=C(C)OC(C)=O~-93~97	allyl acetate~C=CCOC(C)=O~6~104	2-pentenoic acid~CCC=CC(=O)O~10	1,4-pentadiene diepoxide~C1OC1CC1CO1	allylacetic acid~C=CCCC(=O)O~-22~188	2,3-pentanedione~CCC(=O)C(C)=O~-52~110	3-methylbutyrolactone~CC1COC(=O)C1	vinyl propionate~C=COC(=O)CC~-80~95	methyl cyclopropanecarboxylate~COC(=O)C1CC1~~112	cyclopropylacetic acid~O=C(O)CC1CC1	tetrahydrofuran-2-carbaldehyde~O=CC1CCCO1~~142	2-methylcyclopropanecarboxylic acid~CC1CC1C(=O)O~~191	cyclobutanecarboxylic acid~O=C(O)C1CCC1~-7~192	2-vinyl-1,3-dioxolane~C=CC1OCCO1~~114	2-oxopentanal~CCCC(=O)C=O~~112	4,7-dihydro-1,3-dioxepine~C1=CCOCOC1~~126	2-methyl-3-butenoic acid~C=CC(C)C(=O)O	2-methyl-2,2'-bioxirane~CC1(C2CO2)CO1	methyl 3-butenoate~C=CCC(=O)OC~~107	1-methylcyclopropane-1-carboxylic acid~CC1(C(=O)O)CC1~30~184	pent-3-enoic acid~CC=CCC(=O)O~~193	tetrahydrofuran-3-carbaldehyde~O=CC1CCOC1	4-oxopentanal~CC(=O)CCC=O~-21	2-pentene-4-one-2-ol~CC(=O)C=C(C)O	5-methyldihydro-3(2H)-furanone~CC1CC(=O)CO1	4-methoxy-3-buten-2-one~COC=CC(C)=O	2,2-dimethylpropanedial~CC(C)(C=O)C=O	2-methyl-4-methylene-1,3-dioxolane~C=C1COC(C)O1	6-methyl-4H-1,3-dioxine~CC1=CCOCO1	3-methoxybut-3-en-2-one~C=C(OC)C(C)=O	2,4-dimethyl-1,3-dioxole~CC1=COC(C)O1
C5H8O2S	(allylthio)acetic acid~C=CCSCC(=O)O
C5H8O3	3-methyl-2-oxobutanoic acid~CC(C)C(=O)C(=O)O~32~170	levulinic acid~CC(=O)CCC(=O)O~33~246	2-oxopentanoic acid~CCCC(=O)C(=O)O~6~179	2-hydroxyethyl acrylate~C=CC(=O)OCCO~~191	5-(hydroxymethyl)oxolan-2-one~O=C1CCC(CO)O1	methyl acetoacetate~COC(=O)CC(C)=O~28~168	2-tetrahydrofuroic acid~O=C(O)C1CCCO1~21	ethyl pyruvate~CCOC(=O)C(C)=O~-50~155	acetoxyacetone~CC(=O)COC(C)=O~75~171	4-ethyl-1,3-dioxolan-2-one~CCC1COC(=O)O1	tetrahydrofuran-3-carboxylic acid~O=C(O)C1CCOC1	methyl 3-oxoisobutyrate~COC(=O)C(C)C=O	methyl 4-oxobutanoate~COC(=O)CCC=O	2-acetoxypropanal~CC(=O)OC(C)C=O	allyl methyl carbonate~C=CCOC(=O)OC	methyl 3-methoxyacrylate~COC=CC(=O)OC	methyl 2-methylglycidate~COC(=O)C1(C)CO1	3-hydroxy-2-butenoate~COC(=O)C=C(C)O	4,4-dimethyl-1,3-dioxolan-2-one~CC1(C)COC(=O)O1
C5H8O3S	4-(methylthio)-2-oxobutyric acid~CSCCC(=O)C(=O)O~150
C5H8O4	dimethyl malonate~COC(=O)CC(=O)OC~-62~181	glutaric acid~O=C(O)CCCC(=O)O~98~273	methylsuccinic acid~CC(CC(=O)O)C(=O)O~118	ethylmalonic acid~CCC(C(=O)O)C(=O)O~112~180	4-methoxy-4-oxobutanoic acid~COC(=O)CCC(=O)O~58	2-acetoxypropanoic acid~CC(=O)OC(C)C(=O)O~57	dimethylmalonic acid~CC(C)(C(=O)O)C(=O)O~191	methylene diacetate~CC(=O)OCOC(C)=O~118~170	4-(methoxymethyl)-1,3-dioxolan-2-one~COCC1COC(=O)O1	1,2-propanediol diformate~CC(COC=O)OC=O	2-formyloxyethyl acetate~CC(=O)OCCOC=O
C5H8O5	citramalic acid~CC(O)(CC(=O)O)C(=O)O~119	arabonolactone~O=C1OC(CO)C(O)C1O~114
C5H8OS	tetrahydrothiopyran-4-one~O=C1CCSCC1~66	2-methyltetrahydrothiophen-3-one~CC1SCCC1=O	dihydro-2H-thiopyran-3(4H)-one~O=C1CCCSC1
C5H8S	propargyl ethyl sulfide~C#CCSCC	3-methyl-2,5-dihydrothiophene~CC1=CCSC1	4-methyl-2,3-dihydrothiophene~CC1=CSCC1
C5H8Si	silacyclohexadiene-2,5~C1=C[SiH2]C=CC1	cyclopenta-2,4-dien-1-ylsilane~[SiH3]C1C=CC=C1
C5H9N	3-amino-3-methyl-1-butyne~C#CC(C)(C)N~18~80	3-dimethylamino-1-propyne~C#CCN(C)C~215	isovaleronitrile~CC(C)CC#N~-101~129	pivalonitrile~CC(C)(C)C#N~19~105	2-methylbutanenitrile~CCC(C)C#N~116~123	1,2,3,6-tetrahydropyridine~C1=CCNCC1~-48~117	1-piperideine~C1=NCCCC1~60	valeronitrile~CCCCC#N~-96~140	2,5-dihydro-1-methylpyrrole~CN1CC=CC1	2-methyl-1-pyrroline~CC1=NCCC1~~100	1-propenylaziridine~CC=CN1CC1	penta-1,4-dien-1-amine~C=CCC=CN
C5H9N3	histamine~NCCC1=CN=CN1~83~210	betazole~NCCC1=CC=NN1~~120	1,3-dimethyl-1H-pyrazol-5-amine~CC1=NN(C)C(N)=C1~78	1-ethyl-1H-pyrazol-5-amine~CCN1N=CC=C1N	5-propyl-1H-1,2,4-triazole~CCCC1=NC=NN1	N'-(cyanomethyl)-N,N-dimethyl-methanimidamide~CN(C)C=NCC#N
C5H9N3O	2,4,5-trimethyl-1,2,4-triazol-3-one~CC1=NN(C)C(=O)N1C	1-(2-cyanoethyl)-3-methylurea~CNC(=O)NCCC#N
C5H9N3O2	5-propoxy-1,2-dihydro-1,2,4-triazol-3-one~CCCOC1=NC(=O)NN1
C5H9N3S	2,4,5-trimethyl-1,2,4-triazole-3-thione~CC1=NN(C)C(=S)N1C	2,3,5-trimethyl-1,2,3-triazole-4-thione~CC1=NN(C)N(C)C1=S	methyl N'-cyano-N,N-dimethylcarbamimidothioate~CSC(=NC#N)N(C)C
C5H9NO	1-methyl-2-pyrrolidinone~CN1CCCC1=O~-24~204	2-piperidone~O=C1CCCCN1~39~260	3-ethoxypropionitrile~CCOCCC#N~49~171	N,N-dimethylacrylamide~C=CC(=O)N(C)C~100	2-ethyl-2-oxazoline~CCC1=NCCO1~-62~128	butanone cyanohydrin~CCC(C)(O)C#N	tert-butyl isocyanate~CC(C)(C)N=C=O~86	butyl isocyanate~CCCCN=C=O~~125	3-dimethylaminoacrolein~CN(C)C=CC=O~~272	cyclopentanone oxime~ON=C1CCCC1~58~196	N-methyl-N-vinylacetamide~C=CN(C)C(C)=O	3-methylbut-2-enamide~CC(C)=CC(N)=O~108	1-isocyanato-2-methylpropane~CC(C)CN=C=O~~106	N-formylpyrrolidine~O=CN1CCCC1~~93	5-methyl-2-pyrrolidone~CC1CCC(=O)N1~43~248	4,4-dimethyl-2-oxazoline~CC1(C)COC=N1	4-amino-3-penten-2-one~CC(=O)C=C(C)N~43	5-methoxy-3,4-dihydro-2H-pyrrole~COC1=NCCC1	1-methylpyrrolidin-3-one~CN1CCC(=O)C1	cyclopropylmethylketone oxime~CC(=NO)C1CC1~39	pent-2-enamide~CCC=CC(N)=O~153	4-iminopentan-2-one~CC(=N)CC(C)=O	2-methoxyisobutyronitrile~COC(C)(C)C#N
C5H9NO2	proline~O=C(O)C1CCCN1~221	allylglycine~C=CCC(N)C(=O)O~256	N-(ethoxycarbonyl)aziridine~CCOC(=O)N1CC1	pyroglutaminol~O=C1CCC(CO)N1~86	1-(hydroxymethyl)pyrrolidin-2-one~O=C1CCCN1CO~78	N-methylacetoacetamide~CNC(=O)CC(C)=O~47	methyl 3-aminocrotonate~COC(=O)C=C(C)N~52	4-formylmorpholine~O=CN1CCOCC1~21~238	1-(carbomethoxymethyl)aziridine~COC(=O)CN1CC1	N-methyldiacetamide~CC(=O)N(C)C(C)=O~-25~195	methoxymethylacrylamide~C=CC(=O)NCOC~-1	3,3-dimethoxypropanenitrile~COC(CC#N)OC	N-methyl-2-morpholinone~CN1CCOC(=O)C1	5,5-dimethyl-1,3-oxazolidin-2-one~CC1(C)CNC(=O)O1	4,4-dimethyl-2-oxazolidinone~CC1(C)COC(=O)N1~56	4,5-dimethyl-2-oxazolidinone~CC1NC(=O)OC1C	3-methyl-3-nitroso-butan-2-one~CC(=O)C(C)(C)N=O	pent-4-enyl nitrite~C=CCCCON=O	3-methylbut-3-enyl nitrite~C=C(C)CCON=O	3-methoxyiminobutan-2-one~CON=C(C)C(C)=O	3-oximino-2-pentanone~CCC(=NO)C(C)=O~54
C5H9NO2S	2-isothiocyanato-1,1-dimethoxyethane~COC(CN=C=S)OC	2-methyl-1,3-thiazolidine-4-carboxylic acid~CC1NC(C(=O)O)CS1
C5H9NO3	hydroxyproline~O=C(O)C1CC(O)CN1~274	acetyl-β-alanine~CC(O)=NCCC(=O)O~78	aminolevulinic acid~NCC(=O)CCC(=O)O~118	N-acetyl-dl-alanine~CC(=O)NC(C)C(=O)O~136	2-(propan-2-ylideneamino)oxyethanoic acid~CC(C)=NOCC(=O)O~76	3-hydroxy-l-proline~O=C(O)C1NCCC1O~232	3-(2-hydroxyethyl)-2-oxazolidinone~O=C1OCCN1CCO	methyl 2-(N-methylformamido)acetate~COC(=O)CN(C)C=O	acetylurethane~CCOC(=O)NC(C)=O~76	allyl N-methylolcarbamate~C=CCOC(=O)NCO~57	methyl acetylglycinate~COC(=O)CNC(C)=O~58	methyl 2-methyl-2-nitroso-propanoate~COC(=O)C(C)(C)N=O
C5H9NO3S	N-acetyl-l-cysteine~CC(=O)NC(CS)C(=O)O~110	tiopronin~CC(S)C(=O)NCC(=O)O~96
C5H9NO4	glutamic acid~NC(CCC(=O)O)C(=O)O~224~205	N-methyl-d-aspartic acid~CNC(CC(=O)O)C(=O)O	N-methyliminodiacetic acid~CN(CC(=O)O)CC(=O)O~226	5-hydroxy-4-oxo-l-norvaline~NC(CC(=O)CO)C(=O)O	a-methyl-l-asp~CC(N)(CC(=O)O)C(=O)O	N-acetylserine~CC(=O)NC(CO)C(=O)O~208
C5H9NOS	mha nitrile~CSCCC(O)C#N	3-methoxypropyl isothiocyanate~COCCCN=C=S
C5H9NOS2	4-morpholinecarbodithioic acid~S=C(S)N1CCOCC1
C5H9NS	1-methyl-2-pyrrolidinethione~CN1CCCC1=S	tert-butyl isothiocyanate~CC(C)(C)N=C=S~10~140	butyl isothiocyanate~CCCCN=C=S~115~167	butyl thiocyanate~CCCCSC#N~~186	isobutyl isothiocyanate~CC(C)CN=C=S~~160	2-ethylthiazoline~CCC1=NCCS1~162	sec-butyl isothiocyanate~CCC(C)N=C=S	4-methylthiobutanenitrile~CSCCCC#N	4,5-dihydro-2,5-dimethylthiazole~CC1=NCC(C)S1	2-thiocyanato-2-methylpropane~CC(C)(C)SC#N	2-methylpropyl thiocyanate~CC(C)CSC#N~-59~175
C5H9NS2	pyrrolidine dithiocarbamate~S=C(S)N1CCCC1	3-(methylthio)propyl isothiocyanate~CSCCCN=C=S	4,4-dimethyl-1,3-thiazolidine-2-thione~CC1(C)CSC(=S)N1
C5H9O3P	trimethylolethane cyclic phosphite~CC12COP(OC1)OC2~98
C5HN	penta-2,4-diynenitrile~C#CC#CC#N
C5HN3	ethylenetricarbonitrile~N#CC=C(C#N)C#N
C5N2OS2	2-oxo-1,3-dithiole-4,5-dicarbonitrile~N#CC1=C(C#N)SC(=O)S1
C5N4	methanetetracarbonitrile~N#CC(C#N)(C#N)C#N~132
C5O2	penta-1,2,3,4-tetraene-1,5-dione~O=C=C=C=C=C=O
C6Cl2F2H2	1,3-dichloro-2,5-difluorobenzene~FC1=CC(Cl)=C(F)C(Cl)=C1~-3	1,3-dichloro-2,4-difluorobenzene~FC1=C(Cl)C(F)=C(Cl)C=C1	1,2-dichloro-3,6-difluorobenzene~FC1=C(Cl)C(Cl)=C(F)C=C1	1,4-dichloro-2,5-difluorobenzene~FC1=CC(Cl)=C(F)C=C1Cl~48~164	1,2-dichloro-3,4-difluorobenzene~FC1=C(F)C(Cl)=C(Cl)C=C1
C6Cl2FH3	2,4-dichloro-1-fluorobenzene~FC1=C(Cl)C=C(Cl)C=C1~-14~173	2,5-dichlorofluorobenzene~FC1=C(Cl)C=CC(Cl)=C1~4	1,3-dichloro-2-fluorobenzene~FC1=C(Cl)C=CC=C1Cl~35~168	2,3-dichlorofluorobenzene~FC1=C(Cl)C(Cl)=CC=C1	3,5-dichlorofluorobenzene~FC1=CC(Cl)=CC(Cl)=C1~~160	1,2-dichloro-4-fluorobenzene~FC1=CC(Cl)=C(Cl)C=C1~-1~171
C6Cl2FH3O	2,6-dichloro-4-fluorophenol~OC1=C(Cl)C=C(F)C=C1Cl~42
C6Cl2FH4N	2,6-dichloro-4-fluorobenzenamine~NC1=C(Cl)C=C(F)C=C1Cl~33
C6Cl2H10	1,4-dichlorocyclohexane~ClC1CCC(Cl)CC1	1,1-dichlorocyclohexane~ClC1(Cl)CCCCC1~-37~171	1,2-dichlorocyclohexane~ClC1CCCCC1Cl~-5~191
C6Cl2H10O	dichloropinacolin~CC(C)(C)C(=O)C(Cl)Cl~50	6-chlorohexanoyl chloride~O=C(Cl)CCCCCCl	2,2-dichlorohexanal~CCCCC(Cl)(Cl)C=O
C6Cl2H10O2	butyl dichloroacetate~CCCCOC(=O)C(Cl)Cl~~194	2-(1,2-dichloroethyl)-4-methyl-1,3-dioxolane~CC1COC(C(Cl)CCl)O1	isobutyl dichloroacetate~CC(C)COC(=O)C(Cl)Cl	sec-butyl dichloroacetate~CCC(C)OC(=O)C(Cl)Cl	isopropyl 2,3-dichloropropionate~CC(C)OC(=O)C(Cl)CCl	chloromethyl 2-chloropentanoate~CCCC(Cl)C(=O)OCCl	chloromethyl 4-chloropentanoate~CC(Cl)CCC(=O)OCCl	chloromethyl 5-chloropentanoate~O=C(CCCCCl)OCCl	2,2-dichlorohexanoic acid~CCCCC(Cl)(Cl)C(=O)O	1,1-dimethylethyl dichloroacetate~CC(C)(C)OC(=O)C(Cl)Cl
C6Cl2H10Si	diallyldichlorosilane~C=CC[Si](Cl)(Cl)CC=C
C6Cl2H11N	N,N-dichlorocyclohexylamine~ClN(Cl)C1CCCCC1
C6Cl2H11NO	N,N-bis(2-chloroethyl)acetamide~CC(=O)N(CCCl)CCCl
C6Cl2H11NS	2,6-dichloro-4-ethylthiomorpholine~CCN1CC(Cl)SC(Cl)C1
C6Cl2H11NSi	(3-cyanobutyl)methyldichlorosilane~CC(C#N)CC[Si](C)(Cl)Cl
C6Cl2H12	2,2-dichloro-3,3-dimethylbutane~CC(C)(C)C(C)(Cl)Cl~150	1,6-dichlorohexane~ClCCCCCCCl~-13~205	2,5-dichlorohexane~CC(Cl)CCC(C)Cl	1,5-dichloro-3-methylpentane~CC(CCCl)CCCl	1,1-dichlorohexane~CCCCCC(Cl)Cl	1,2-dichlorohexane~CCCCC(Cl)CCl~~172	1,1-dichloro-3,3-dimethylbutane~CC(C)(C)CC(Cl)Cl~0~148	1,3-dichlorohexane~CCCC(Cl)CCCl	2,2-dichlorohexane~CCCCC(C)(Cl)Cl	2,3-dichlorohexane~CCCC(Cl)C(C)Cl
C6Cl2H12O	bis(2-chloro-1-methylethyl) ether~CC(CCl)OC(C)CCl~-99~184	1,1'-oxybis(3-chloropropane)~ClCCCOCCCCl~~205	bis(2-chloroisopropyl)ether~CC(C)(Cl)OC(C)(C)Cl~2~187	bis(2-chloropropyl)ether~CC(Cl)COCC(C)Cl
C6Cl2H12O2	1,2-bis(2-chloroethoxy)ethane~ClCCOCCOCCCl~-31~214	di(2-chloroethyl)acetal~CC(OCCCl)OCCCl~~195	2,2-dichloro-1,1-diethoxyethane~CCOC(OCC)C(Cl)Cl~~184
C6Cl2H12S	bis(3-chloropropyl)sulfide~ClCCCSCCCCl
C6Cl2H12Si2	bis(chlorodimethylsilyl)acetylene~C[Si](C)(Cl)C#C[Si](C)(C)Cl
C6Cl2H13N	bis(2-chloroethyl)ethylamine~CCN(CCCl)CCCl~-34~194
C6Cl2H14Si	dichlorodipropylsilane~CCC[Si](Cl)(Cl)CCC~~176	amylmethyldichlorosilane~CCCCC[Si](C)(Cl)Cl~~170
C6Cl2H16Si2	1,2-bis(chlorodimethylsilyl)ethane~C[Si](C)(Cl)CC[Si](C)(C)Cl~38~198
C6Cl2H2	2,3-dichlorocyclohexa-1,3-dien-5-yne~ClC1=CC#CC=C1Cl	1,3-dichlorocyclohexa-1,3-dien-5-yne~ClC1=CC(Cl)=CC#C1
C6Cl2H2O2	2,6-dichloro-1,4-benzoquinone~O=C1C=C(Cl)C(=O)C(Cl)=C1~122	2,5-dichloro-1,4-benzoquinone~O=C1C=C(Cl)C(=O)C=C1Cl~162	2,3-dichloro-p-benzoquinone~O=C1C=CC(=O)C(Cl)=C1Cl
C6Cl2H3NO	6-chloronicotinoyl chloride~O=C(Cl)C1=CN=C(Cl)C=C1~50~85	2-chloronicotinoyl chloride~O=C(Cl)C1=CC=CN=C1Cl~56~99	1,3-dichloro-2-nitrosobenzene~O=NC1=C(Cl)C=CC=C1Cl~172
C6Cl2H4	1,4-dichlorobenzene~ClC1=CC=C(Cl)C=C1~53~174	1,2-dichlorobenzene~ClC1=CC=CC=C1Cl~-17~180	1,3-dichlorobenzene~ClC1=CC=CC(Cl)=C1~-25~172
C6Cl2H4N2	N,N'-dichloro-p-benzoquinonediimide~ClN=C1C=CC(=NCl)C=C1~128
C6Cl2H4O	2,4-dichlorophenol~OC1=C(Cl)C=C(Cl)C=C1~43~210	2,5-dichlorophenol~OC1=C(Cl)C=CC(Cl)=C1~58~222	2,6-dichlorophenol~OC1=C(Cl)C=CC=C1Cl~67~226	2,3-dichlorophenol~OC1=C(Cl)C(Cl)=CC=C1~57~206	3,5-dichlorophenol~OC1=CC(Cl)=CC(Cl)=C1~68~233	3,4-dichlorophenol~OC1=CC(Cl)=C(Cl)C=C1~68~253
C6Cl2H4O2	2,5-dichlorohydroquinone~OC1=CC(Cl)=C(O)C=C1Cl~172	2,6-dichlorohydroquinone~OC1=CC(Cl)=C(O)C(Cl)=C1~158	4,6-dichlororesorcinol~OC1=CC(O)=C(Cl)C=C1Cl~113~254	2,3-dichlorohydroquinone~OC1=C(Cl)C(Cl)=C(O)C=C1	4,5-dichlorobenzene-1,2-diol~OC1=CC(Cl)=C(Cl)C=C1O~116	3,5-dichlorobenzene-1,2-diol~OC1=C(O)C(Cl)=CC(Cl)=C1~84
C6Cl2H4OS	3-acetyl-2,5-dichlorothiophene~CC(=O)C1=C(Cl)SC(Cl)=C1~39
C6Cl2H4S	3,4-dichlorothiophenol~SC1=CC(Cl)=C(Cl)C=C1	2,5-dichlorobenzenethiol~SC1=C(Cl)C=CC(Cl)=C1~28	3,5-dichlorobenzenethiol~SC1=CC(Cl)=CC(Cl)=C1~64	2,6-dichlorobenzenethiol~SC1=C(Cl)C=CC=C1Cl~167	2,4-dichlorobenzenethiol~SC1=C(Cl)C=C(Cl)C=C1~20	2,3-dichlorothiophenol~SC1=C(Cl)C(Cl)=CC=C1~46
C6Cl2H5N	2,5-dichloroaniline~NC1=C(Cl)C=CC(Cl)=C1~45~250	3,4-dichloroaniline~NC1=CC(Cl)=C(Cl)C=C1~72~273	2,4-dichloroaniline~NC1=C(Cl)C=C(Cl)C=C1~63~245	2,3-dichloroaniline~NC1=C(Cl)C(Cl)=CC=C1~24~252	3,5-dichloroaniline~NC1=CC(Cl)=CC(Cl)=C1~52~261	2,6-dichloroaniline~NC1=C(Cl)C=CC=C1Cl~39	2-chloro-5-(chloromethyl)pyridine~ClCC1=CN=C(Cl)C=C1~97	N,N-dichloroaniline~ClN(Cl)C1=CC=CC=C1
C6Cl2H5NO	3,4-dichloro-N-hydroxyaniline~ONC1=CC(Cl)=C(Cl)C=C1~75	5-amino-2,4-dichlorophenol~NC1=CC(O)=C(Cl)C=C1Cl	2-amino-4,6-dichlorophenol~NC1=C(O)C(Cl)=CC(Cl)=C1~96	4-amino-2,6-dichlorophenol~NC1=CC(Cl)=C(O)C(Cl)=C1~168
C6Cl2H5OP	phenyl phosphorodichloridite~ClP(Cl)OC1=CC=CC=C1
C6Cl2H5P	dichlorophenylphosphine~ClP(Cl)C1=CC=CC=C1~-51~236
C6Cl2H6N2	4,5-dichloro-o-phenylenediamine~NC1=CC(Cl)=C(Cl)C=C1N~160	2,6-dichloro-p-phenylenediamine~NC1=CC(Cl)=C(N)C(Cl)=C1~125	2,5-dichlorobenzene-1,4-diamine~NC1=CC(Cl)=C(N)C=C1Cl~170	2,5-dichlorophenylhydrazine~NNC1=C(Cl)C=CC(Cl)=C1~255	4,6-dichloro-2-ethylpyrimidine~CCC1=NC(Cl)=CC(Cl)=N1
C6Cl2H8	1,1-dichloro-4-methylpenta-1,3-diene~CC(C)=CC=C(Cl)Cl~~168
C6Cl2H8O2	adipoyl chloride~O=C(Cl)CCCCC(=O)Cl~263	2,3-dichloropropyl acrylate~C=CC(=O)OCC(Cl)CCl
C6Cl2H9P	dichloro(3,3-dimethylbut-1-ynyl)phosphane~CC(C)(C)C#CP(Cl)Cl
C6Cl3FH2	1,3,5-trichloro-2-fluorobenzene~FC1=C(Cl)C=C(Cl)C=C1Cl	1,2,4-trichloro-5-fluorobenzene~FC1=CC(Cl)=C(Cl)C=C1Cl~62	1,2,5-trichloro-3-fluorobenzene~FC1=C(Cl)C(Cl)=CC(Cl)=C1	1,2,3-trichloro-4-fluorobenzene~FC1=C(Cl)C(Cl)=C(Cl)C=C1
C6Cl3H11Si	cyclohexyltrichlorosilane~Cl[Si](Cl)(Cl)C1CCCCC1
C6Cl3H12N	trichlormethine~ClCCN(CCCl)CCCl~-2
C6Cl3H13Si	hexyltrichlorosilane~CCCCCC[Si](Cl)(Cl)Cl~~190	dichloro(3-chloropropyl)propylsilane~CCC[Si](Cl)(Cl)CCCCl
C6Cl3H3	1,2,4-trichlorobenzene~ClC1=CC(Cl)=C(Cl)C=C1~17~214	1,2,3-trichlorobenzene~ClC1=CC=CC(Cl)=C1Cl~53~219	1,3,5-trichlorobenzene~ClC1=CC(Cl)=CC(Cl)=C1~63~209
C6Cl3H3O	2,4,6-trichlorophenol~OC1=C(Cl)C=C(Cl)C=C1Cl~70~249	2,4,5-trichlorophenol~OC1=CC(Cl)=C(Cl)C=C1Cl~68~262	3,4,5-trichlorophenol~OC1=CC(Cl)=C(Cl)C(Cl)=C1~101~275	2,3,6-trichlorophenol~OC1=C(Cl)C=CC(Cl)=C1Cl~58~272	2,3,5-trichlorophenol~OC1=C(Cl)C(Cl)=CC(Cl)=C1~62~248	2,3,4-trichlorophenol~OC1=C(Cl)C(Cl)=C(Cl)C=C1~80
C6Cl3H3S	2,4,5-trichlorothiophenol~SC1=CC(Cl)=C(Cl)C=C1Cl~119
C6Cl3H4N	2,4,6-trichloroaniline~NC1=C(Cl)C=C(Cl)C=C1Cl~78~262	2,4,5-trichloroaniline~NC1=CC(Cl)=C(Cl)C=C1Cl~96~270	2,3,4-trichloroaniline~NC1=C(Cl)C(Cl)=C(Cl)C=C1~73~292	3,4,5-trichloroaniline~NC1=CC(Cl)=C(Cl)C(Cl)=C1~99	2-(trichloromethyl)pyridine~ClC(Cl)(Cl)C1=CC=CC=N1~-10
C6Cl3H5Si	trichloro(phenyl)silane~Cl[Si](Cl)(Cl)C1=CC=CC=C1~-33~201
C6Cl3H9	1,1,1-trichloro-4-methyl-4-pentene~C=C(C)CCC(Cl)(Cl)Cl
C6Cl3H9O	1,2,4-trichloro-2-methylpentan-3-one~CC(Cl)C(=O)C(C)(Cl)CCl
C6Cl3H9Si	3-cyclohexenyltrichlorosilane~Cl[Si](Cl)(Cl)C1CC=CCC1
C6Cl4H10	1,1,1,3-tetrachloro-4-methylpentane~CC(C)C(Cl)CC(Cl)(Cl)Cl
C6Cl4H2	1,2,4,5-tetrachlorobenzene~ClC1=CC(Cl)=C(Cl)C=C1Cl~139~247	1,2,3,4-tetrachlorobenzene~ClC1=C(Cl)C(Cl)=C(Cl)C=C1~47~254	1,2,3,5-tetrachlorobenzene~ClC1=CC(Cl)=C(Cl)C(Cl)=C1~51~245
C6ClF2H3	2-chloro-1,3-difluorobenzene~FC1=CC=CC(F)=C1Cl	1-chloro-3,4-difluorobenzene~FC1=C(F)C=C(Cl)C=C1~~127	1-chloro-3,5-difluorobenzene~FC1=CC(F)=CC(Cl)=C1	1-chloro-2,5-difluorobenzene~FC1=CC(Cl)=C(F)C=C1	1-chloro-2,4-difluorobenzene~FC1=CC(F)=C(Cl)C=C1~127~127
C6ClF2H4N	2-chloro-3,6-difluorobenzenamine~NC1=C(F)C=CC(F)=C1Cl~29	2-chloro-4,6-difluoroaniline~NC1=C(F)C=C(F)C=C1Cl~30
C6ClF3H2	1-chloro-2,3,4-trifluorobenzene~FC1=C(F)C(F)=C(Cl)C=C1	2-chloro-1,3,5-trifluorobenzene~FC1=CC(F)=C(Cl)C(F)=C1	1-chloro-2,4,5-trifluorobenzene~FC1=CC(F)=C(Cl)C=C1F	2-chloro-1,3,4-trifluorobenzene~FC1=C(F)C(Cl)=C(F)C=C1
C6ClFH12	6-fluorohexyl chloride~FCCCCCCCl~~168
C6ClFH4	1-chloro-2-fluorobenzene~FC1=CC=CC=C1Cl~-43~138	1-chloro-4-fluorobenzene~FC1=CC=C(Cl)C=C1~-27~130	1-chloro-3-fluorobenzene~FC1=CC(Cl)=CC=C1~~128
C6ClFH4O	2-chloro-4-fluorophenol~OC1=C(Cl)C=C(F)C=C1~22	2-chloro-6-fluorophenol~OC1=C(F)C=CC=C1Cl~65	4-chloro-2-fluorophenol~OC1=C(F)C=C(Cl)C=C1	3-chloro-4-fluorophenol~OC1=CC(Cl)=C(F)C=C1~41	4-chloro-3-fluorophenol~OC1=CC(F)=C(Cl)C=C1~52	2-chloro-5-fluorophenol~OC1=C(Cl)C=CC(F)=C1
C6ClFH4S	2-chloro-4-fluorothiophenol~FC1=CC(Cl)=C(S)C=C1	3-chloro-4-fluorothiophenol~FC1=C(Cl)C=C(S)C=C1
C6ClFH5N	4-chloro-3-fluorobenzenamine~NC1=CC(F)=C(Cl)C=C1~62~226	2-chloro-5-fluorobenzenamine~NC1=C(Cl)C=CC(F)=C1~26~211	3-chloro-4-fluoroaniline~NC1=CC(Cl)=C(F)C=C1~45~227	5-chloro-2-fluoroaniline~NC1=C(F)C=CC(Cl)=C1	2-chloro-4-fluoroaniline~NC1=C(Cl)C=C(F)C=C1	4-chloro-2-fluoroaniline~NC1=C(F)C=C(Cl)C=C1	3-chloro-2-fluoroaniline~NC1=C(F)C(Cl)=CC=C1	2-chloro-6-fluoroaniline~NC1=C(F)C=CC=C1Cl~32
C6ClFH6N2	4-chloro-5-fluorobenzene-1,2-diamine~NC1=CC(F)=C(Cl)C=C1N
C6ClH10N	6-chlorohexanenitrile~N#CCCCCCCl
C6ClH10NO2	4-(chloroacetyl)morpholine~O=C(CCl)N1CCOCC1~29
C6ClH11	chlorocyclohexane~ClC1CCCCC1~-45~143	6-chloro-1-hexene~C=CCCCCCl~~129	1-chloro-1-methylcyclopentane~CC1(Cl)CCCC1
C6ClH11N2	3-chloro-3,5,5-trimethyl-4H-pyrazole~CC1(C)CC(C)(Cl)N=N1
C6ClH11O	1-chloropinacolone~CC(C)(C)C(=O)CCl~120~172	4-chlorocyclohexanol~OC1CCC(Cl)CC1	3,3-dimethylbutyryl chloride~CC(C)(C)CC(=O)Cl~~129	6-chloro-2-hexanone~CC(=O)CCCCCl	4-methylvaleryl chloride~CC(C)CCC(=O)Cl~~143	2-chlorocyclohexanol~OC1CCCCC1Cl~29	2-ethylbutyryl chloride~CCC(CC)C(=O)Cl~~140	2,2-dimethylbutyryl chloride~CCC(C)(C)C(=O)Cl~~132	2-(chloromethyl)tetrahydro-2H-pyran~ClCC1CCCCO1	2-methylvaleryl chloride~CCCC(C)C(=O)Cl~~138	3-(chloromethyl)-3-ethyloxetane~CCC1(CCl)COC1	hexanoyl chloride~CCCCCC(=O)Cl~-87~153	2,3-dimethylbutanoyl chloride~CC(C)C(C)C(=O)Cl
C6ClH11O2	chloromethyl pivalate~CC(C)(C)C(=O)OCCl~134	ethyl 4-chlorobutyrate~CCOC(=O)CCCCl~~184	4-chlorobutyl acetate~CC(=O)OCCCCCl	1-allyloxy-3-chloro-2-propanol~C=CCOCC(O)CCl	butyl 2-chloroacetate~CCCCOC(=O)CCl~~181	4-(chloromethyl)-2,2-dimethyl-1,3-dioxolane~CC1(C)OCC(CCl)O1~~157	pentyl chloroformate~CCCCCOC(=O)Cl	tert-butyl chloroacetate~CC(C)(C)OC(=O)CCl~~150	isopropyl 2-chloropropanoate~CC(C)OC(=O)C(C)Cl~~152	methyl 5-chloropentanoate~COC(=O)CCCCCl	3-chlorobutyl acetate~CC(=O)OCCC(C)Cl	sec-butyl chloroacetate~CCC(C)OC(=O)CCl~~164	isopropyl 3-chloropropionate~CC(C)OC(=O)CCCl	2-methylpropyl 2-chloroacetate~CC(C)COC(=O)CCl	neopentyl chloroformate~CC(C)(C)COC(=O)Cl	propyl 3-chloropropanoate~CCCOC(=O)CCCl~~180	propyl 2-chloropropanoate~CCCOC(=O)C(C)Cl	ethyl 2-chlorobutyrate~CCOC(=O)C(Cl)CC	chloromethyl pentanoate~CCCCC(=O)OCCl
C6ClH11O3	ethyl (r)-(+)-4-chloro-3-hydroxybutyrate~CCOC(=O)CC(O)CCl	ethyl 2-chloro-2-ethoxyacetate~CCOC(=O)C(Cl)OCC	1-methoxyisopropyl chloroacetate~COC(C)(C)OC(=O)CCl
C6ClH11S	cyclohexanesulfenyl chloride~ClSC1CCCCC1
C6ClH12N	4-chloro-1-methylpiperidine~CN1CCC(Cl)CC1~~161	1-chloro-N,N,2-trimethylpropenylamine~CC(C)=C(Cl)N(C)C	N-chlorocyclohexanamine~ClNC1CCCCC1~24
C6ClH12NO	2-chloro-N,N-diethylacetamide~CCN(CC)C(=O)CCl~58~149	4-(2-chloroethyl)morpholine~ClCCN1CCOCC1	N-(sec-butyl)-2-chloroacetamide~CCC(C)NC(=O)CCl	2-chloro-N,N-dimethylbutanamide~CCC(Cl)C(=O)N(C)C
C6ClH12NO2	2-chloro-N-(3-methoxypropyl)acetamide~COCCCNC(=O)CCl
C6ClH12NOSi	chloro(3-isocyanatopropyl)dimethylsilane~C[Si](C)(Cl)CCCN=C=O
C6ClH12NSi	(3-cyanopropyl)dimethylchlorosilane~C[Si](C)(Cl)CCCC#N
C6ClH13	1-chlorohexane~CCCCCCCl~-94~135	2-chloro-4-methylpentane~CC(C)CC(C)Cl~~116	1-chloro-3,3-dimethylbutane~CC(C)(C)CCCl~~115	3-chlorohexane~CCCC(Cl)CC~~121	2-chlorohexane~CCCCC(C)Cl~~124	2-chloro-2,3-dimethylbutane~CC(C)C(C)(C)Cl~~112	3-(chloromethyl)pentane~CCC(CC)CCl~~126	1-chloro-2,3-dimethylbutane~CC(C)C(C)CCl~~124	3-chloro-3-methylpentane~CCC(C)(Cl)CC~~68	2-chloro-2-methylpentane~CCCC(C)(C)Cl~~111	1-chloro-4-methylpentane~CC(C)CCCCl	1-chloro-2,2-dimethylbutane~CCC(C)(C)CCl	1-chloro-2-methylpentane~CCCC(C)CCl	1-chloro-3-methylpentane~CCC(C)CCCl	3-chloro-2-methylpentane~CCC(Cl)C(C)C
C6ClH13O	6-chlorohexanol~OCCCCCCCl~102	1-(2-chloroethoxy)butane~CCCCOCCCl	1-chloro-4-ethoxybutane~CCOCCCCCl
C6ClH13O2	chloroacetaldehyde diethyl acetal~CCOC(CCl)OCC~~157	1-chloro-3-isopropoxypropan-2-ol~CC(C)OCC(O)CCl~~182	1-chloro-3-propoxy-2-propanol~CCCOCC(O)CCl	1-(2-chloroethoxy)-2-ethoxyethane~CCOCCOCCCl
C6ClH13O3	triethylene glycol monochloride~OCCOCCOCCCl
C6ClH13OS	(2-chloroethylthio)ethyl ethyl ether~CCOCCSCCCl
C6ClH13Si	1-chloro-3-trimethylsilylpropene~C[Si](C)(C)CC=CCl
C6ClH14N	2-chlorotriethylamine~CCN(CC)CCCl~174	N-chloro-N,N-diisopropylamine~CC(C)N(Cl)C(C)C
C6ClH14P	chlorodiisopropylphosphine~CC(C)P(Cl)C(C)C
C6ClH15O2Si	(chloromethyl)diethoxymethylsilane~CCO[Si](C)(CCl)OCC~~160
C6ClH15OSi	2-(trimethylsilyl)ethoxymethyl chloride~C[Si](C)(C)CCOCCl~~57	(chloromethyl)dimethylisopropoxysilane~CC(C)O[Si](C)(C)CCl
C6ClH15Si	tert-butyldimethylsilyl chloride~CC(C)(C)[Si](C)(C)Cl~90~125	chlorotriethylsilane~CC[Si](Cl)(CC)CC~-50~146	butyldimethylchlorosilane~CCCC[Si](C)(C)Cl~~139	(3-chloropropyl)trimethylsilane~C[Si](C)(C)CCCCl~~151
C6ClH3N2	6-chloronicotinonitrile~N#CC1=CN=C(Cl)C=C1~115	2-chloro-4-cyanopyridine~N#CC1=CC(Cl)=NC=C1~49	6-chloro-2-pyridinecarbonitrile~N#CC1=CC=CC(Cl)=N1~87	2-chloro-3-cyanopyridine~N#CC1=CC=CN=C1Cl~104
C6ClH3O2	chloroquinone~O=C1C=CC(=O)C(Cl)=C1~56
C6ClH4N3	5-chlorobenzotriazole~ClC1=CC2=NNN=C2C=C1~158	1-chlorobenzotriazole~ClN1N=NC2=CC=CC=C21~106
C6ClH4NO	quinone chlorimide~O=C1C=CC(=NCl)C=C1~85	p-chloronitrosobenzene~O=NC1=CC=C(Cl)C=C1~92
C6ClH4NO2	2-chloronicotinic acid~O=C(O)C1=CC=CN=C1Cl~190	2-chloroisonicotinic acid~O=C(O)C1=CC(Cl)=NC=C1~245	6-chloropicolinic acid~O=C(O)C1=CC=CC(Cl)=N1~190	6-chloronicotinic acid~O=C(O)C1=CN=C(Cl)C=C1~199
C6ClH4O2P	o-phenylene phosphorochloridite~ClP1OC2=CC=CC=C2O1~30
C6ClH5	chlorobenzene~ClC1=CC=CC=C1~-45~132
C6ClH5N2O	6-chloronicotinamide~N=C(O)C1=CN=C(Cl)C=C1~214	2-chloronicotinamide~NC(=O)C1=CC=CN=C1Cl~164
C6ClH5O	4-chlorophenol~OC1=CC=C(Cl)C=C1~43~219	2-chlorophenol~OC1=CC=CC=C1Cl~8~173	3-chlorophenol~OC1=CC(Cl)=CC=C1~32~210
C6ClH5O2	chlorohydroquinone~OC1=CC(Cl)=C(O)C=C1~108~263	4-chlororesorcinol~OC1=CC(O)=C(Cl)C=C1~107~257	3-chlorobenzene-1,2-diol~OC1=C(O)C(Cl)=CC=C1~48	4-chlorobenzene-1,2-diol~OC1=C(O)C=C(Cl)C=C1~90	5-chlororesorcinol~OC1=CC(O)=CC(Cl)=C1
C6ClH5O3	chlorokojic acid~O=C1C=C(CCl)OC=C1O~166
C6ClH5OS	2-acetyl-5-chlorothiophene~CC(=O)C1=CC=C(Cl)S1~52	2-thiopheneacetyl chloride~O=C(Cl)CC1=CC=CS1
C6ClH5S	4-chlorothiophenol~SC1=CC=C(Cl)C=C1~61~206	3-chlorothiophenol~SC1=CC(Cl)=CC=C1~302	2-chlorothiophenol~SC1=CC=CC=C1Cl~~206
C6ClH5S2	4-chlorobenzene-1,3-dithiol~SC1=CC(S)=C(Cl)C=C1
C6ClH6N	4-chloroaniline~NC1=CC=C(Cl)C=C1~70~231	2-chloroaniline~NC1=CC=CC=C1Cl~-2~209	3-chloroaniline~NC1=CC(Cl)=CC=C1~-10~230	2-chloro-6-methylpyridine~CC1=NC(Cl)=CC=C1~~184	2-chloro-5-methylpyridine~CC1=CN=C(Cl)C=C1	2-chloro-4-methylpyridine~CC1=CC(Cl)=NC=C1~115~192	2-chloro-3-methylpyridine~CC1=CC=CN=C1Cl~193
C6ClH6NO	4-amino-2-chlorophenol~NC1=CC(Cl)=C(O)C=C1~162	2-chloro-3-methoxypyridine~COC1=CC=CN=C1Cl~46	2-amino-4-chlorophenol~NC1=C(O)C=CC(Cl)=C1~140	p-chlorophenylhydroxylamine~ONC1=CC=C(Cl)C=C1	2-amino-5-chlorophenol~NC1=C(O)C=C(Cl)C=C1~154	2-chloro-6-methoxypyridine~COC1=CC=CC(Cl)=N1~~186	1-methyl-6-chloro-pyrid-2-one~CN1C(=O)C=CC=C1Cl	2-chloro-5-aminophenol~NC1=CC(O)=C(Cl)C=C1~98
C6ClH7N2	6-chloro-3-pyridinemethanamine~NCC1=CN=C(Cl)C=C1~30	3-amino-2-chloro-4-methylpyridine~CC1=C(N)C(Cl)=NC=C1~61	2-chloro-1,4-diaminobenzene~NC1=CC(Cl)=C(N)C=C1~64	4-chlorobenzene-1,3-diamine~NC1=CC(N)=C(Cl)C=C1~91	4-chloro-1,2-diaminobenzene~NC1=C(N)C=C(Cl)C=C1~76~229	3-amino-6-chloro-2-picoline~CC1=C(N)C=CC(Cl)=N1	3-amino-2-chloro-6-picoline~CC1=NC(Cl)=C(N)C=C1	3,5-diaminochlorobenzene~NC1=CC(N)=CC(Cl)=C1	3-amino-2-chloro-5-picoline~CC1=CC(N)=C(Cl)N=C1	2-chloro-5-ethylpyrimidine~CCC1=CN=C(Cl)N=C1	3-chloro-2,5-dimethylpyrazine~CC1=NC(Cl)=C(C)N=C1~~68	6-chloro-4-methylpyridin-3-amine~CC1=C(N)C=NC(Cl)=C1	2-chloro-4,6-dimethylpyrimidine~CC1=CC(C)=NC(Cl)=N1~38	2-chloro-3-ethylpyrazine~CCC1=NC=CN=C1Cl
C6ClH7N2O	5-chloro-1-hydroxy-N-methylpyridin-2-imine~CN=C1C=CC(Cl)=CN1O	5-chloro-1-methoxypyridin-2-imine~CON1C=C(Cl)C=CC1=N
C6ClH7O	2,4-hexadienoyl chloride~CC=CC=CC(=O)Cl	2-(chloromethyl)-5-methyl-furan~CC1=CC=C(CCl)O1
C6ClH8N3	2-chloro-N,N-dimethylpyrimidin-4-amine~CN(C)C1=NC(Cl)=NC=C1~81
C6ClH8NO	4-(chloromethyl)-3,5-dimethylisoxazole~CC1=NOC(C)=C1CCl
C6ClH8NO2	1-(2-chloroethyl)pyrrolidine-2,5-dione~O=C1CCC(=O)N1CCCl
C6ClH8NS	clomethiazole~CC1=C(CCCl)SC=N1~128
C6ClH9	3-chlorocyclohexene~ClC1C=CCCC1	1-chlorocyclohexene~ClC1=CCCCC1~~140	6-chlorohex-1-yne~C#CCCCCCl~~144	3-chloro-3-methylpent-1-yne~C#CC(C)(Cl)CC	4-chloro-4-methylpent-2-yne~CC#CC(C)(C)Cl
C6ClH9N2	5-chloro-1-ethyl-2-methylimidazole~CCN1C(Cl)=CN=C1C
C6ClH9O	2-chlorocyclohexanone~O=C1CCCCC1Cl~23	2-methylpent-2-enoyl chloride~CCC=C(C)C(=O)Cl
C6ClH9O2	2-chloroethyl methacrylate~C=C(C)C(=O)OCCCl~-38	allyl 2-chloropropanoate~C=CCOC(=O)C(C)Cl	ethyl 3-chlorobut-2-enoate~CCOC(=O)C=C(C)Cl
C6ClH9O2S	2-methyl-3-(acetylthio)propionyl chloride~CC(=O)SCC(C)C(=O)Cl	2-mercapto-2-methyl-4-oxopentanoyl chloride~CC(=O)CC(C)(S)C(=O)Cl
C6ClH9O3	ethyl 2-chloroacetoacetate~CCOC(=O)C(Cl)C(C)=O	2-acetoxyisobutyryl chloride~CC(=O)OC(C)(C)C(=O)Cl	ethyl 4-chloroacetoacetate~CCOC(=O)CC(=O)CCl~-8	methyl 4-(chloroformyl)butyrate~COC(=O)CCCC(=O)Cl	ethyl 3-(chloroformyl)propionate~CCOC(=O)CCC(=O)Cl	3-chloro-2-hydroxypropyl acrylate~C=CC(=O)OCC(O)CCl	2-chloroethyl 3-oxobutanoate~CC(=O)CC(=O)OCCCl~~198	methyl (e)-4-chloro-3-methoxy-2-butenoate~COC(=O)C=C(CCl)OC
C6F2H10O2	2-fluoroethyl 4-fluorobutanoate~O=C(CCCF)OCCF
C6F2H12	2,2-difluorohexane~CCCCC(C)(F)F
C6F2H4	1,2-difluorobenzene~FC1=CC=CC=C1F~-47~94	1,3-difluorobenzene~FC1=CC=CC(F)=C1~-69~83	1,4-difluorobenzene~FC1=CC=C(F)C=C1~-23~89
C6F2H4O	2,5-difluorophenol~OC1=C(F)C=CC(F)=C1~42	3,5-difluorophenol~OC1=CC(F)=CC(F)=C1~55	2,6-difluorophenol~OC1=C(F)C=CC=C1F~40~60	2,4-difluorophenol~OC1=C(F)C=C(F)C=C1~22~52	3,4-difluorophenol~OC1=CC(F)=C(F)C=C1~36	2,3-difluorophenol~OC1=C(F)C(F)=CC=C1~36
C6F2H4S	2,4-difluorothiophenol~FC1=CC(F)=C(S)C=C1
C6F2H5N	2,4-difluoroaniline~NC1=C(F)C=C(F)C=C1~-8~170	3,4-difluoroaniline~NC1=CC(F)=C(F)C=C1~228	2,3-difluoroaniline~NC1=C(F)C(F)=CC=C1	2,6-difluoroaniline~NC1=C(F)C=CC=C1F	3,5-difluoroaniline~NC1=CC(F)=CC(F)=C1~40	2,5-difluoroaniline~NC1=C(F)C=CC(F)=C1~134~177
C6F2H8	1,1-difluoro-2-methyl-3-vinylcyclopropane~C=CC1C(C)C1(F)F	1,1-difluoro-2-(trans-1-propenyl)cyclopropane~CC=CC1CC1(F)F
C6F2H8O	4,4-difluorocyclohexanone~O=C1CCC(F)(F)CC1~39
C6F2H8S	4-(difluoromethylidene)thiane~FC(F)=C1CCSCC1
C6F3H10N	4-(trifluoromethyl)piperidine~FC(F)(F)C1CCNCC1~~133
C6F3H11	1,1,1-trifluorohexane~CCCCCC(F)(F)F
C6F3H3	1,2,4-trifluorobenzene~FC1=CC(F)=C(F)C=C1~~90	1,3,5-trifluorobenzene~FC1=CC(F)=CC(F)=C1~-6~77	1,2,3-trifluorobenzene~FC1=CC=CC(F)=C1F~~95
C6F3H3O	3,4,5-trifluorophenol~OC1=CC(F)=C(F)C(F)=C1~54	2,3,4-trifluorophenol~OC1=C(F)C(F)=C(F)C=C1~32	2,4,5-trifluorophenol~OC1=CC(F)=C(F)C=C1F~41	2,3,6-trifluorophenol~OC1=C(F)C=CC(F)=C1F~34	2,3,5-trifluorophenol~OC1=C(F)C(F)=CC(F)=C1	2,4,6-trifluorophenol~OC1=C(F)C=C(F)C=C1F~50
C6F3H4N	2,3,4-trifluoroaniline~NC1=C(F)C(F)=C(F)C=C1	2-(trifluoromethyl)pyridine~FC(F)(F)C1=CC=CC=N1~~143	3-(trifluoromethyl)pyridine~FC(F)(F)C1=CC=CN=C1~~114	2,4,6-trifluoroaniline~NC1=C(F)C=C(F)C=C1F~35~57	2,4,5-trifluoroaniline~NC1=CC(F)=C(F)C=C1F~60	4-(trifluoromethyl)pyridine~FC(F)(F)C1=CC=NC=C1~~109	3,4,5-trifluoroaniline~NC1=CC(F)=C(F)C(F)=C1~62	2,3,6-trifluoroaniline~NC1=C(F)C=CC(F)=C1F
C6F3H5Si	phenyltrifluorosilane~F[Si](F)(F)C1=CC=CC=C1~-18~102
C6F3H9Si	trimethyl(3,3,3-trifluoroprop-1-ynyl)silane~C[Si](C)(C)C#CC(F)(F)F
C6F4H2	1,2,3,4-tetrafluorobenzene~FC1=C(F)C(F)=C(F)C=C1~-42~94	1,2,4,5-tetrafluorobenzene~FC1=CC(F)=C(F)C=C1F~4~90	1,2,3,5-tetrafluorobenzene~FC1=CC(F)=C(F)C(F)=C1~-46~84
C6FH11	fluorocyclohexane~FC1CCCCC1~13~103
C6FH11O	hexanoyl fluoride~CCCCCC(=O)F~~122
C6FH11O2	6-fluorohexanoic acid~O=C(O)CCCCCF
C6FH13	1-fluorohexane~CCCCCCF~-103~88
C6FH13O	6-fluorohexanol~OCCCCCCF
C6FH15Si	fluorotriethylsilane~CC[Si](F)(CC)CC~~110
C6FH3N2	2-fluoro-3-pyridinecarbonitrile~N#CC1=CC=CN=C1F~30
C6FH3O2	2-fluoro-1,4-benzoquinone~O=C1C=CC(=O)C(F)=C1
C6FH4NO2	2-fluoroisonicotinic acid~O=C(O)C1=CC(F)=NC=C1~196	5-fluoropyridine-2-carboxylic acid~O=C(O)C1=NC=C(F)C=C1~157
C6FH5	fluorobenzene~FC1=CC=CC=C1~-42~85
C6FH5O	4-fluorophenol~OC1=CC=C(F)C=C1~48~186	2-fluorophenol~OC1=CC=CC=C1F~16~151	3-fluorophenol~OC1=CC(F)=CC=C1~14~178
C6FH5O2	3-fluorobenzene-1,2-diol~OC1=C(O)C(F)=CC=C1~71
C6FH5S	4-fluorothiophenol~FC1=CC=C(S)C=C1~50~162	3-fluorothiophenol~FC1=CC(S)=CC=C1~~156	2-fluorothiophenol~FC1=CC=CC=C1S
C6FH6N	4-fluoroaniline~NC1=CC=C(F)C=C1~-2~182	2-fluoroaniline~NC1=CC=CC=C1F~-29~175	3-fluoroaniline~NC1=CC(F)=CC=C1~-5~188	2-fluoro-6-methylpyridine~CC1=NC(F)=CC=C1~~142	2-fluoro-4-methylpyridine~CC1=CC(F)=NC=C1~~157
C6FH6NO	4-amino-3-fluorophenol~NC1=C(F)C=C(O)C=C1~139	2-amino-5-fluorophenol~NC1=C(O)C=C(F)C=C1~40	2-amino-4-fluorophenol~NC1=C(O)C=CC(F)=C1~146
C6H10	2,4-hexadiene~CC=CC=CC~-45~82	2-methyl-1,3-pentadiene~C=C(C)C=CC~76~76	hexa-1,3-diene~C=CC=CCC~-102~72	cyclohexene~C1=CCCCC1~-103~83	2,3-dimethylbuta-1,3-diene~C=C(C)C(=C)C~-76~69	1,5-hexadiene~C=CCCC=C~-141~59	1,4-hexadiene~C=CCC=CC~~65	2-ethyl-1,3-butadiene~C=CC(=C)CC~~73	3-methyl-1,3-pentadiene~C=CC(C)=CC	isopropenylcyclopropane~C=C(C)C1CC1~-102~70	1-hexyne~C#CCCCC~-132~71	1-methylcyclopentene~CC1=CCCC1~-127~75	3,3-dimethyl-1-butyne~C#CC(C)(C)C~-78~38	4-methyl-1,3-pentadiene~C=CC=C(C)C~-70~76	methylenecyclopentane~C=C1CCCC1~-127~75	3-methylpenta-1,2-diene~C=C=C(C)CC~~70	2-methyl-2,3-pentadiene~CC=C=C(C)C~~71	4-methyl-1-pentyne~C#CCC(C)C~-105~61	4-methylpenta-1,2-diene~C=C=CC(C)C~~70	2-hexyne~CC#CCCC~-89~84	norsabinane~C1CC2CC2C1~-78~82	3-methylpent-1-yne~C#CC(C)CC~~57	2-methyl-1-vinylcyclopropane~C=CC1CC1C	4-methyl-2-pentyne~CC#CC(C)C~-110~73	1-propenyl-cyclopropane~CC=CC1CC1	3-methyl-1,4-pentadiene~C=CC(C)C=C~~52	1,2-hexadiene~C=C=CCCC~~76	2-methyl-1,4-pentadiene~C=CCC(=C)C~~56	ethenylcyclobutane~C=CC1CCC1	propan-2-ylidenecyclopropane~CC(C)=C1CC1	cyclopropylcyclopropane~C1CC1C1CC1~-83~76	3-hexyne~CCC#CCC~-104~82	3-methylcyclopentene~CC1C=CCC1~124	4-methylcyclopentene~CC1CC=CC1~-161~68	spirohexane~C1CC2(C1)CC2	2,3-hexadiene~CC=C=CCC~~68	1,3,3-trimethylcyclopropene~CC1=CC1(C)C	1,1-dimethyl-2-methylenecyclopropane~C=C1CC1(C)C	1-ethenyl-1-methylcyclopropane~C=CC1(C)CC1	1,2-dimethylcyclobutene~CC1=C(C)CC1	ethylidenecyclobutane~CC=C1CCC1~-105~80
C6H10N2	2-ethyl-4-methylimidazole~CCC1=NC=C(C)N1~47~294	1-propylimidazole~CCCN1C=CN=C1	1-pyrrolidineacetonitrile~N#CCN1CCCC1	3-(1-aziridinyl)butyronitrile~CC(CC#N)N1CC1	2-isopropylimidazole~CC(C)C1=NC=CN1~132	1-piperidinecarbonitrile~N#CN1CCCCC1	1-(dimethylamino)pyrrole~CN(C)N1C=CC=C1	1,3,5-trimethylpyrazole~CC1=CC(C)=NN1C~37~170	2,3-dihydro-5,6-dimethylpyrazine~CC1=NCCN=C1C	2,5-dimethylpyrrol-1-amine~CC1=CC=C(C)N1N	3,4,5-trimethyl-1H-pyrazole~CC1=NNC(C)=C1C	3-(cyclopropylamino)propionitrile~N#CCCNC1CC1	1-ethyl-3-methyl-1H-pyrazole~CCN1C=CC(C)=N1	4-cyanopiperidine~N#CC1CCNCC1	2-propylimidazole~CCCC1=NC=CN1~35	1-ethyl-2-methyl-1H-imidazole~CCN1C=CN=C1C	N,N-dimethyl-N'-prop-2-ynyl-methanimidamide~C#CCN=CN(C)C	1,3-dimethyl-2-methylidene-imidazole~C=C1N(C)C=CN1C	dicyclopropyldiazene~C1CC1N=NC1CC1
C6H10N2O	diallylnitrosamine~C=CCN(CC=C)N=O	(3,5-dimethylpyrazol-1-yl)methanol~CC1=CC(C)=NN1CO~108	1-(1H-imidazol-1-yl)propan-2-ol~CC(O)CN1C=CN=C1	2-(2-methylimidazol-1-yl)ethanol~CC1=NC=CN1CCO~64	3-propyl-1,4-dihydropyrazol-5-one~CCCC1=NNC(=O)C1~208	1-prop-2-enylimidazolidin-2-one~C=CCN1CCNC1=O
C6H10N2O2	piracetam~NC(=O)CN1CCCC1=O~152	5-ethyl-5-methylhydantoin~CCC1(C)NC(=O)NC1=O	sarcosine anhydride~CN1CC(=O)N(C)CC1=O~150~305	3,6-dimethylpiperazine-2,5-dione~CC1NC(=O)C(C)NC1=O~283	1-ethylpiperazine-2,3-dione~CCN1CCNC(=O)C1=O~144	nioxime~O=NC1=C(NO)CCCC1~192	naop~C=CCN(CC(C)=O)N=O	1,5,5-trimethylhydantoin~CN1C(=O)NC(=O)C1(C)C~162	1,4-diformylpiperazine~O=CN1CCN(C=O)CC1~128	1-nitroso-3-methyl-4-piperidone~CC1CN(N=O)CCC1=O
C6H10N2OS	1-ethyl-3-methyl-2-thioxoimidazolidin-4-one~CCN1CC(=O)N(C)C1=S~152	4-ethyl-4-methyl-5-thioxoimidazolidin-2-one~CCC1(C)NC(=O)NC1=S~232
C6H10N2S	(5-methylimidazol-4-yl)methylthiomethane~CSCC1=C(C)NC=N1	1,2,4-trimethylpyrazole-3-thione~CC1=CN(C)N(C)C1=S
C6H10N2S2	1,4-dimethylpiperazine-2,3-dithione~CN1CCN(C)C(=S)C1=S
C6H10N4	pentylenetetrazole~C1CCC2=NN=NN2CC1~60
C6H10O	meparfynol~C#CC(C)(O)CC~30~120	cyclohexanone~O=C1CCCCC1~-28~155	mesityl oxide~CC(=O)C=C(C)C~-53~130	sorbic alcohol~CC=CC=CCO~30~78	2-hexenal~CCCC=CC=O~160	cyclohexene oxide~C1CCC2OC2C1~-35~132	2-methyl-2-pentenal~CCC=C(C)C=O~-95~136	allyl ether~C=CCOCC=C~-6~94	2-cyclohexen-1-ol~OC1C=CCCC1~108~176	1,2-epoxy-5-hexene~C=CCCC1CO1~~120	3-hexenal~CCC=CCC=O~~121	cyclopentanecarbaldehyde~O=CC1CCCC1~~134	3-methylcyclopentanone~CC1CCC(=O)C1~58~143	2-ethylbut-2-enal~CC=C(C=O)CC~~133	1,4-epoxycyclohexane~C1CC2CCC1O2~~120	2-methylcyclopentanone~CC1CCCC1=O~-75~140	1-hexyn-3-ol~C#CC(O)CCC~-80~142	2-methylenepentanal~C=C(C=O)CCC~~117	methyl 1-methylcyclopropyl ketone~CC(=O)C1(C)CC1~~126	1-butenyl methyl ketone~CCC=CC(C)=O	5-hexen-2-one~C=CCCC(C)=O~~129	4-hexen-3-one~CC=CC(=O)CC~~138	4-methylpent-4-en-2-one~C=C(C)CC(C)=O~-73~124	4-methyl-2-pentenal~CC(C)C=CC=O~~110	5-hexyn-1-ol~C#CCCCCO~172	isopropyl vinyl ketone~C=CC(=O)C(C)C	cyclobutyl methyl ketone~CC(=O)C1CCC1~~138	3-cyclohexen-1-ol~OC1CC=CCC1	1-hexen-3-one~C=CC(=O)CCC	5-hexyn-3-ol~C#CCC(O)CC	2-methyl-3-pentyn-2-ol~CC#CC(C)(C)O	1-ethoxybuta-1,3-diene~C=CC=COCC	3-hexyn-2-ol~CCC#CC(C)O	isopropenyl ethyl ketone~C=C(C)C(=O)CC~-69~118	3,6-dihydro-4-methyl-2H-pyran~CC1=CCOCC1~~118	3-hexyn-1-ol~CCC#CCCO~163	1,5-hexadien-3-ol~C=CCC(O)C=C~~134	4-hexyn-3-ol~CC#CC(O)CC	3-methoxycyclopentene~COC1C=CCC1	2-methyl-4-pentenal~C=CCC(C)C=O	6-methyl-3,4-dihydro-2H-pyran~CC1=CCCCO1	2-hexyn-1-ol~CCCC#CCO	3-methylpent-2-enal~CCC(C)=CC=O	1-(2-methylcyclopropyl)ethanone~CC(=O)C1CC1C	1-methoxycyclopentene~COC1=CCCC1	1-ethynoxybutane~C#COCCCC~~104	4-methoxycyclopentene~COC1CC=CC1	hexa-3,5-dien-2-ol~C=CC=CC(C)O	5-ethyl-2,3-dihydrofuran~CCC1=CCCO1	6-methyl-3,6-dihydro-2H-pyran~CC1C=CCCO1~~103	5-hexen-3-one~C=CCC(=O)CC	2-ethylbut-1-en-1-one~CCC(=C=O)CC	endo-2-ethylidenetetrahydrofuran~CC=C1CCCO1	3-methyl-3-penten-2-one~CC=C(C)C(C)=O~159	1-prop-1-enoxyprop-1-ene~CC=COC=CC	2-ethoxybuta-1,3-diene~C=CC(=C)OCC	1,4-hexadien-3-ol~C=CC(O)C=CC
C6H10O2	allyl glycidyl ether~C=CCOCC1CO1~-100~154	3,4-dihydro-2-methoxy-2H-pyran~COC1CCC=CO1~~127	2-oxepanone~O=C1CCCCCO1~-1~215	gamma-caprolactone~CCC1CCC(=O)O1~-18~218	ethyl methacrylate~C=C(C)C(=O)OCC~-60~116	2-hexenoic acid~CCCC=CC(=O)O~31~217	delta-hexalactone~CC1CCCC(=O)O1~17	ethyl (e)-but-2-enoate~CC=CC(=O)OCC~~136	5,5-dimethyl-dihydro-furan-2-one~CC1(C)CCC(=O)O1	acetonylacetone~CC(=O)CCC(C)=O~-6~194	2-methyl-2-pentenoic acid~CCC=C(C)C(=O)O~24~214	adipoin~O=C1CCCCC1O~92	1,5-hexadiene-3,4-diol~C=CC(O)C(O)C=C~106~141	1,5-hexadiene diepoxide~C(CC1CO1)C1CO1	cyclopentanecarboxylic acid~O=C(O)C1CCCC1~-7~212	methallyl acetate~C=C(C)COC(C)=O~~124	3,3-dimethyloxolan-2-one~CC1(C)CCOC1=O	vinyl butyrate~C=COC(=O)CCC~117	1,2-bis(ethenoxy)ethane~C=COCCOC=C~~126	methyl 3,3-dimethylacrylate~COC(=O)C=C(C)C~114~136	methylacetylacetone~CC(=O)C(C)C(C)=O~203	3-butenyl acetate~C=CCCOC(C)=O~~125	3-methylpentanedial~CC(CC=O)CC=O	n-propyl acrylate~C=CC(=O)OCCC~~121	1-methylallyl acetate~C=CC(C)OC(C)=O~~112	methyl 2-methylbut-2-enoate~CC=C(C)C(=O)OC~~128	prenyl formate~CC(C)=CCOC=O	isopropyl acrylate~C=CC(=O)OC(C)C~~110	hex-3-enoic acid~CCC=CCC(=O)O~12	4-methylpentane-2,3-dione~CC(=O)C(=O)C(C)C~~118	allyl propionate~C=CCOC(=O)CC~~123	methyl-delta-valerolactone~CC1CCCOC1=O	2-methyl-4-pentenoic acid~C=CCC(C)C(=O)O~~188	2-butenyl acetate~CC=CCOC(C)=O	3-hexyne-2,5-diol~CC(O)C#CC(C)O~70	2,3-hexanedione~CCCC(=O)C(C)=O~-30~128	2-methylpent-3-enoic acid~CC=CC(C)C(=O)O~~199	ethenyl 2-methylpropanoate~C=COC(=O)C(C)C~-95~104	4-methoxy-3,6-dihydro-2H-pyran~COC1=CCOCC1~~156	methyl (e)-3-pentenoate~CC=CCC(=O)OC	3-methylpent-2-enoic acid~CCC(C)=CC(=O)O	methyl pent-2-enoate~CCC=CC(=O)OC	3,4-hexanedione~CCC(=O)C(=O)CC~-10~130	ethyl cyclopropanecarboxylate~CCOC(=O)C1CC1~~128	4-methyltetrahydro-2H-pyran-2-one~CC1CCOC(=O)C1	methyl cyclobutanecarboxylate~COC(=O)C1CCC1~~136	2,2-dimethylbut-3-enoic acid~C=CC(C)(C)C(=O)O~~185	3-ethoxymethacrolein~CCOC=C(C)C=O	ethyl 3-butenoate~C=CCC(=O)OCC~~119	4-methylpent-2-enoic acid~CC(C)C=CC(=O)O~35~217	4,5-dimethyldihydrofuran-2(3H)-one~CC1CC(=O)OC1C~~210	1,4-dimethoxy-2-butyne~COCC#CCOC	5-hexenoic acid~C=CCCCC(=O)O~-37~203	adipaldehyde~O=CCCCCC=O~-8	2,4-hexanedione~CCC(=O)CC(C)=O~198	4,4-dimethoxybut-1-yne~C#CCC(OC)OC~~130	2-propylacrylic acid~C=C(CCC)C(=O)O	2,3-dimethoxy-1,3-butadiene~C=C(OC)C(=C)OC~19	2-vinyl-1,3-dioxane~C=CC1OCCCO1~~138	2-ethylbut-2-enoic acid~CC=C(CC)C(=O)O~45~209	cyclohex-2-ene-1,4-diol~OC1C=CC(O)CC1	2-cyclohexenyl hydroperoxide~OOC1C=CCCC1	isopropyl-beta-propiolactone~CC(C)C1COC1=O	propyl-beta-propiolactone~CCCC1COC1=O	2,3,4,7-tetrahydrooxepin-2-ol~OC1CCC=CCO1
C6H10O2S	2-(methylthio)ethyl acrylate~C=CC(=O)OCCSC	methyl allylthioacetate~C=CCSCC(=O)OC	ethyl 3-thioxobutanoate~CCOC(=O)CC(C)=S
C6H10O2S2	ethyl 1,3-dithiolane-2-carboxylate~CCOC(=O)C1SCCS1	hexanebis(thioic) acid~O=C(S)CCCCC(=O)S
C6H10O2Si	3-(trimethylsilyl)propynoic acid~C[Si](C)(C)C#CC(=O)O~48
C6H10O3	2-hydroxyethyl methacrylate~C=C(C)C(=O)OCCO~-12	4-methyl-2-oxovaleric acid~CC(C)CC(=O)C(=O)O~10	mevalonolactone~CC1(O)CCOC(=O)C1~28	ethyl acetoacetate~CCOC(=O)CC(C)=O~-45~180	glycidyl ether~C(OCC1CO1)C1CO1~~260	2-methoxyethyl acrylate~C=CC(=O)OCCOC	4-acetylbutyric acid~CC(=O)CCCC(=O)O~14~274	tetrahydro-2H-pyran-4-carboxylic acid~O=C(O)C1CCOCC1	propionic anhydride~CCC(=O)OC(=O)CC~-45~168	3,3-dimethyl-2-oxobutyric acid~CC(C)(C)C(=O)C(=O)O~90~189	methyl 3-oxopentanoate~CCC(=O)CC(=O)OC	acetoin acetate~CC(=O)OC(C)C(C)=O	2-hydroxypropyl acrylate~C=CC(=O)OCC(C)O~~225	methyl levulinate~COC(=O)CCC(C)=O~237	2,2-dimethyl-1,3-dioxolane-4-carbaldehyde~CC1(C)OCC(C=O)O1~108	ethyl 2-(hydroxymethyl)acrylate~C=C(CO)C(=O)OCC	ethyl 2,3-epoxybutyrate~CCOC(=O)C1OC1C	methyl 3-hydroxy-2-methylenebutyrate~C=C(C(=O)OC)C(C)O	butyl glyoxylate~CCCCOC(=O)C=O	ethyl 4-oxobutanoate~CCOC(=O)CCC=O~~162	allyl ethyl carbonate~C=CCOC(=O)OCC	2,5-dimethoxy-2,5-dihydrofuran~COC1C=CC(OC)O1~~161	methyl 2-methyl-3-oxobutanoate~COC(=O)C(C)C(C)=O~178	allyl 2-hydroxypropanoate~C=CCOC(=O)C(C)O~~176	3-oxobutyl acetate~CC(=O)CCOC(C)=O	5,5-dimethyl-1,3-dioxan-2-one~CC1(C)COC(=O)OC1~110	2-methyl-4-oxopentanoic acid~CC(=O)CC(C)C(=O)O	3-methyl-4-oxopentanoic acid~CC(=O)C(C)CC(=O)O	2-hydroxyhexanedial~O=CCCCC(O)C=O~-3	ethyl 2-methoxyacrylate~C=C(OC)C(=O)OCC	methyl (e)-3-methoxybut-2-enoate~COC(=O)C=C(C)OC~~176	ethyl 2-oxobutanoate~CCOC(=O)C(=O)CC~~162	1-methoxypentane-2,4-dione~COCC(=O)CC(C)=O	2,2-dimethyl-1,3-dioxan-5-one~CC1(C)OCC(=O)CO1	ethyl 1-hydroxycyclopropane-1-carboxylate~CCOC(=O)C1(O)CC1	ethyl 3-hydroxy-2-methylprop-2-enoate~CCOC(=O)C(C)=CO	acetyl butanoate~CCCC(=O)OC(C)=O	2-oxopropyl propanoate~CCC(=O)OCC(C)=O
C6H10O3S	3-(acetylthio)-2-methylpropanoic acid~CC(=O)SCC(C)C(=O)O~40
C6H10O4	isosorbide~OC1COC2C(O)COC12~63	2-(1-methylethyl)propanedioic acid~CC(C)C(C(=O)O)C(=O)O~130	adipic acid~O=C(O)CCCCC(=O)O~152~338	2,3-dimethylsuccinic acid~CC(C(=O)O)C(C)C(=O)O~132	monomethyl glutarate~COC(=O)CCCC(=O)O	dianhydrodulcitol~OC(C1CO1)C(O)C1CO1~98	2,2-dimethylsuccinic acid~CC(C)(CC(=O)O)C(=O)O~140	3-methylglutaric acid~CC(CC(=O)O)CC(=O)O~87	glycol diacetate~CC(=O)OCCOC(C)=O~-31~184	1,1-diacetoxyethane~CC(=O)OC(C)OC(C)=O~19~168	2-methylglutaric acid~CC(CCC(=O)O)C(=O)O	diethyl oxalate~CCOC(=O)C(=O)OCC~-41~186	naphthodioxane~C1COC2OCCOC2O1	cyclohex-5-ene-1,2,3,4-tetrol~OC1C=CC(O)C(O)C1O~145	dimethyl succinate~COC(=O)CCC(=O)OC~19~197	2-propylmalonic acid~CCCC(C(=O)O)C(=O)O~96	4-ethoxy-4-oxobutanoic acid~CCOC(=O)CCC(=O)O~8	methyl 4-methoxyacetoacetate~COCC(=O)CC(=O)OC	dadm~C=C(O)C(O)C(O)C(=C)O~66	dipropionyl peroxide~CCC(=O)OOC(=O)CC~200	dimethyl methylmalonate~COC(=O)C(C)C(=O)OC~~177	2-ethylsuccinic acid~CCC(CC(=O)O)C(=O)O~84	3,4-dihydroxyhexane-2,5-dione~CC(=O)C(O)C(O)C(C)=O~74	2-methoxyethyl prop-2-eneperoxoate~C=CC(=O)OOCCOC	methyl 2-hydroxy-2-methyl-3-oxobutyrate~COC(=O)C(C)(O)C(C)=O
C6H10OS	allyl thiopropionate~C=CCOC(=S)CC	2-thiepanone~O=C1CCCCCS1	3-mercaptocyclohexonone~O=C1CCCC(S)C1	4-methylthio-3-penten-2-one~CSC(C)=CC(C)=O	2-(prop-2-enoxymethyl)thiirane~C=CCOCC1CS1
C6H10OS2	1-(2-methyl-1,3-dithiolan-2-yl)ethanone~CC(=O)C1(C)SCCS1
C6H10OSi	furan-2-yl(dimethyl)silane~C[SiH](C)C1=CC=CO1
C6H10S	allyl sulfide~C=CCSCC=C~-85~138	cyclohexene sulfide~C1CCC2SC2C1	(e,e) bis(1-propenyl)sulfide~CC=CSC=CC	7-thianorboranane~C1CC2CCC1S2	6-methyl-3,4-dihydro-2H-thiopyran~CC1=CCCCS1	4-methylidenethiane~C=C1CCSCC1	cyclohexylthio~S=C1CCCCC1
C6H10S2	diallyl disulfide~C=CCSSCC=C~~188	2-vinyl-1,3-dithiane~C=CC1SCCCS1
C6H10S3	diallyl trisulfide~C=CCSSSCC=C
C6H10S4	diallyl tetrasulphide~C=CCSSSSCC=C	2,2-bi-1,3-dithiolane~C1CSC(C2SCCS2)S1
C6H11N	diallylamine~C=CCNCC=C~-88~112	hexanenitrile~CCCCCC#N~-80~164	2,2-dimethylbutanenitrile~CCC(C)(C)C#N	isocapronitrile~CC(C)CCC#N~-51~155	1-methyl-1,2,3,6-tetrahydropyridine~CN1CC=CCC1~202	3,4,5,6-tetrahydro-2H-azepine~C1=NCCCCC1	2-cyclohexen-1-amine~NC1C=CCCC1	2,5-dimethyl-2,5-dihydro-1H-pyrrole~CC1C=CC(C)N1	7-azanorbornane~C1CC2CCC1N2	3,3-dimethylbutanenitrile~CC(C)(C)CC#N~33	1-(1-butenyl)aziridine~CCC=CN1CC1	2-ethylbutanenitrile~CCC(C#N)CC~146	1-(2-methylpropenyl)aziridine~CC(C)=CN1CC1	2,3-tetramethyleneaziridine~C1CCC2NC2C1	3-methylvaleronitrile~CCC(C)CC#N~~152	3-methyl-2,3,4,5-tetrahydropyridine~CC1CCC=NC1	5-methyl-2,3,4,5-tetrahydropyridine~CC1C=NCCC1	5-azahepta-2,4-diene~CC=CC=NCC
C6H11N3	1-(3-aminopropyl)imidazole~NCCCN1C=CN=C1~-68	triazbutil~CCCCN1C=NN=C1	1,3,5-trimethyl-1H-pyrazol-4-amine~CC1=NN(C)C(C)=C1N~104	1-n-butyl-1,2,4-triazole~CCCCN1C=NC=N1
C6H11N3S	5-tert-butyl-1,3,4-thiadiazol-2-amine~CC(C)(C)C1=NN=C(N)S1~180
C6H11NO	azepan-2-one~O=C1CCCCCN1~69~271	aethoxen~C=CC(O)CN1CC1	N-isopropylacrylamide~C=CC(=O)NC(C)C~64	N-formylpiperidine~O=CN1CCCCC1~-31~221	cyclohexanone oxime~ON=C1CCCCC1~89~208	N-methyl-2-piperidone~CN1CCCCC1=O~~221	1-ethyl-2-pyrrolidinone~CCN1CCCC1=O~88~97	1-methyl-4-piperidone~CN1CCC(=O)CC1~192	butyrylethylenimine~CCCC(=O)N1CC1	3-isopropoxypropanenitrile~CC(C)OCCC#N	4-(dimethylamino)but-3-en-2-one~CC(=O)C=CN(C)C	2,4,4-trimethyl-2-oxazoline~CC1=NC(C)(C)CO1~~112	pentyl isocyanate~CCCCCN=C=O	1-methylpiperidin-3-one~CN1CCCC(=O)C1	N,N-dimethylmethacrylamide~C=C(C)C(=O)N(C)C	o-methylvalerolactim~COC1=NCCCC1	N,N-dimethylcyclopropanecarboxamide~CN(C)C(=O)C1CC1	1-isocyanato-3-methylbutane~CC(C)CCN=C=O	N-acetylpyrrolidine~CC(=O)N1CCCC1	1,5-dimethyl-2-pyrrolidinone~CC1CCC(=O)N1C~~217	3-methylpiperidin-2-one~CC1CCCNC1=O~55~250	3,3-dimethylpyrrolidin-2-one~CC1(C)CCNC1=O	N,N-dimethylbut-2-enamide~CC=CC(=O)N(C)C~~200	N-ethyl-N-vinylacetamide~C=CN(CC)C(C)=O	hex-2-enamide~CCCC=CC(N)=O
C6H11NO2	pipecolic acid~O=C(O)C1CCCCN1~264	cycloleucine~NC1(C(=O)O)CCCC1~330	nipecotic acid~O=C(O)C1CCCNC1~261	isonipecotic acid~O=C(O)C1CCNCC1~336	cispentacin~NC1CCCC1C(=O)O~196	N,N-dimethylacetoacetamide~CC(=O)CC(=O)N(C)C~120~220	ethyl 3-aminocrotonate~CCOC(=O)C=C(C)N~20~213	4-acetylmorpholine~CC(=O)N1CCOCC1~14	3-aminocyclopentanecarboxylic acid~NC1CCC(C(=O)O)C1	4-propan-2-yl-1,3-oxazolidin-2-one~CC(C)C1COC(=O)N1~71	4,4-dimethoxybutyronitrile~COC(CCC#N)OC~-119	1-(2-hydroxyethyl)pyrrolidin-2-one~O=C1CCCN1CCO~20~295	2,4-dimethyl-4-hydroxymethyl-2-oxazoline~CC1=NC(C)(CO)CO1~30~208	2-(4,5-dihydro-1,3-oxazol-2-yl)propan-1-ol~CC(CO)C1=NCCO1~~62	ethyl N-prop-2-enylcarbamate~C=CCNC(=O)OCC	2,4-dihydroxy-3,3-dimethylbutanenitrile~CC(C)(CO)C(O)C#N	diethoxyacetonitrile~CCOC(C#N)OCC~~56	3-methylpyrrolidine-2-carboxylic acid~CC1CCNC1C(=O)O	N-(ethoxymethyl)acrylamide~C=CC(=O)NCOCC~8	N-acetyl-N-ethylacetamide~CCN(C(C)=O)C(C)=O~~197	oxane-2-carboxamide~NC(=O)C1CCCCO1~90	3-(2-methoxyethoxy)propanenitrile~COCCOCCC#N	N-propanoylpropanamide~CCC(=O)NC(=O)CC~~215	2-hydroxycyclopentane-1-carboxamide~NC(=O)C1CCCC1O	4-methyl-4-nitroso-pentan-2-one~CC(=O)CC(C)(C)N=O	5-methylpyrrolidine-2-carboxylic acid~CC1CCC(C(=O)O)N1	5,5-dimethyl-1,3-oxazinan-2-one~CC1(C)CNC(=O)OC1~112
C6H11NO2S	5,5-dimethyl-4-thiazolidinecarboxylic acid~CC1(C)SCNC1C(=O)O~200	N,s-diacetylcysteamine~CC(=O)NCCSC(C)=O~27	vinthionine~C=CSCCC(N)C(=O)O	2-ethyl-1,3-thiazolidine-4-carboxylic acid~CCC1NC(C(=O)O)CS1
C6H11NO3	gdue~OCC12COCN1COC2~58	4-acetamidobutyric acid~CC(=O)NCCCC(=O)O~127	ethyl acetamidoacetate~CCOC(=O)CNC(C)=O~48	methyl 2-acetamidopropanoate~COC(=O)C(C)NC(C)=O	ethyl N,N-dimethyloxamate~CCOC(=O)C(=O)N(C)C	nn-dimethylsuccinamic acid~CN(C)C(=O)CCC(=O)O~166	2-isopropylideneaminooxypropionic acid~CC(C)=NOC(C)C(=O)O~60	6-amino-6-oxo-hexanoic acid~NC(=O)CCCCC(=O)O~162	methyl 4-(methylamino)-4-oxobutyrate~CNC(=O)CCC(=O)OC	4-formyl-3-methoxymorpholine~COC1COCCN1C=O	2-acetamidoethyl acetate~CC(=O)NCCOC(C)=O	3,3,3-trimethoxypropionitrile~COC(CC#N)(OC)OC
C6H11NOS	1-(2-mercaptoethyl)pyrrolidin-2-one~O=C1CCCN1CCS	4-isopropyloxazolidine-2-thione~CC(C)C1COC(=S)N1	2,2-dimethyl-3-thiomorpholinone~CC1(C)SCCNC1=O
C6H11NS	4-ethyl-2-methylthiazoline~CCC1CSC(C)=N1	pentyl isothiocyanate~CCCCCN=C=S	n-amyl thiocyanate~CCCCCSC#N	2,4,4-trimethyl-5H-1,3-thiazole~CC1=NC(C)(C)CS1	1-isothiocyanato-3-methylbutane~CC(C)CCN=C=S	1-methyl-2-piperidinethione~CN1CCCCC1=S~38	2,3,4,5-tetrahydro-6-(methylthio)pyridine~CSC1=NCCCC1	2-methylbutyl isothiocyanate~CCC(C)CN=C=S	tert-pentyl isothiocyanate~CCC(C)(C)N=C=S
C6H11NS2	allyl dimethyldithiocarbamate~C=CCSC(=S)N(C)C
C6H11NSSi	2-(trimethylsilyl)thiazole~C[Si](C)(C)C1=NC=CS1
C6H11O3P	trimethylolpropane phosphite~CCC12COP(OC1)OC2~54	bis(prop-2-enyl) hydrogen phosphite~C=CCOP(O)OCC=C
C6H11P	3,3-dimethylbut-1-ynylphosphane~CC(C)(C)C#CP
C6H12	4-methyl-2-pentene~CC=CC(C)C~-135~56	3-methyl-2-pentene~CC=C(C)CC~-138~68	Cyclohexane~C1CCCCC1~7~81	2-hexene~CC=CCCC~-98~68	1-hexene~C=CCCCC~-140~63	3,3-dimethyl-1-butene~C=CC(C)(C)C~-115~41	4-methyl-1-pentene~C=CCC(C)C~-154~54	2-methyl-2-pentene~CCC=C(C)C~-135~67	3-methyl-1-pentene~C=CC(C)CC~-154~54	2,3-dimethyl-2-butene~CC(C)=C(C)C~-74~73	2-ethyl-1-butene~C=C(CC)CC~-132~65	2-methyl-1-pentene~C=C(C)CCC~-136~62	1-ethyl-2-methylcyclopropane~CCC1CC1C~~67	methylcyclopentane~CC1CCCC1~-142~72	2,3-dimethyl-1-butene~C=C(C)C(C)C~-157~56	1,1,2-trimethylcyclopropane~CC1CC1(C)C~-138~53	propylcyclopropane~CCCC1CC1~68~69	propan-2-ylcyclopropane~CC(C)C1CC1~-113~58	ethylcyclobutane~CCC1CCC1~-143~70	1,2-dimethylcyclobutane~CC1CCC1C~-122~57
C6H12N2	triethylenediamine~C1CN2CCN1CC2~160~174	6-aminohexanenitrile~N#CCCCCCN~-31~236	diethylaminoacetonitrile~CCN(CC)CC#N~~169	diallylhydrazine~C=CCN(N)CC=C	N-(propan-2-ylideneamino)propan-2-imine~CC(C)=NN=C(C)C~-12~133	1,2-dimethyl-1,4,5,6-tetrahydropyrimidine~CC1=NCCCN1C	3-(propylamino)propionitrile~CCCNCCC#N	2-ethyl-5-methyl-4,5-dihydro-1H-imidazole~CCC1=NCC(C)N1	(butylamino)acetonitrile~CCCCNCC#N	3-(isopropylamino)propanenitrile~CC(C)NCCC#N	propanal azine~CCC=NN=CCC~~137	1,2-dimethyl-3,6-dihydropyridazine~CN1CC=CCN1C	2-N,3-N-dimethylbutane-2,3-diimine~CN=C(C)C(C)=NC	tetramethyldiazetine~CC1(C)N=NC1(C)C	1,1-biazetidine~C1CN(N2CCC2)C1	2-amino-2-methylpentanenitrile~CCCC(C)(N)C#N
C6H12N2O	3-aminoazepan-2-one~NC1CCCCNC1=O~68	1,3-dimethyl-1,3-diazinan-2-one~CN1CCCN(C)C1=O~-23	1-acetylpiperazine~CC(=O)N1CCNCC1~219	3-acetamidopyrrolidine~CC(=O)NC1CCNC1	isonipecotamide~NC(=O)C1CCNCC1~138	1-nitrosoazepane~O=NN1CCCCCC1	2-methylnitrosopiperidine~CC1CCCCN1N=O~142	nipecotamide~NC(=O)C1CCCNC1~112	1-methyl-1,4-diazepan-5-one~CN1CCNC(=O)CC1	1-piperidinecarboxamide~NC(=O)N1CCCCC1~98	3-methylnitrosopiperidine~CC1CCCN(N=O)C1~102	4-methyl-1-nitroso-piperidine~CC1CCN(N=O)CC1	piperidine-2-carboxamide~NC(=O)C1CCCCN1	2,5-dimethyl-N-nitrosopyrrolidine~CC1CCC(C)N1N=O	2-amino-1-cyclopentanecarboxamide~NC(=O)C1CCCC1N
C6H12N2O2	N,N′-diacetylethylenediamine~CC(O)=NCCN=C(C)O~175	dmnm~CC1CN(N=O)CC(C)O1	oppn~CCCN(CC(C)=O)N=O	N-acetyl-l-alanine methylamide~CNC(=O)C(C)NC(C)=O	adipamide~NC(=O)CCCCC(N)=O~226	N-nitroso-n-propylpropionamide~CCCN(N=O)C(=O)CC	N,N,N',N'-tetramethylethanediamide~CN(C)C(=O)C(=O)N(C)C~216	N-(1-acetamidoethyl)ethanamide~CC(=O)NC(C)NC(C)=O~170	methyl piperazine-1-carboxylate~COC(=O)N1CCNCC1	N,N'-diethyloxamide~CCNC(=O)C(=O)NCC~175	diethyl ethanediimidate~CCOC(=N)C(=N)OCC
C6H12N2OS	N-nitrosopropylthiazolidine~CC(C)C1SCCN1N=O
C6H12N2S	3-isothiocyanato-N,N-dimethyl-propan-1-amine~CN(C)CCCN=C=S	1-methyl-3-(2-methylprop-2-enyl)thiourea~C=C(C)CNC(=S)NC~64	N-allyl-N'-ethylthiourea~C=CCNC(=S)NCC	N,N'-dimethyltrimethylenethiourea~CN1CCCN(C)C1=S~78
C6H12N2S2	N,N,N',N'-tetramethyldithiooxamide~CN(C)C(=S)C(=S)N(C)C
C6H12N2Si	N-(trimethylsilyl)imidazole~C[Si](C)(C)N1C=CN=C1~106
C6H12N3P	1,3,5-triaza-7-phosphaadamantane~C1N2CN3CN1CP(C2)C3
C6H12N4	methenamine~C1N2CN3CN1CN(C2)C3~250~280	1,4-dimethyl-5-propan-2-ylidenetetrazole~CC(C)=C1N(C)N=NN1C
C6H12O	4-methyl-2-pentanone~CC(=O)CC(C)C~-85~116	3-hexen-1-ol~CCC=CCCO~91~157	pinacolone~CC(=O)C(C)(C)C~-51~106	hexanal~CCCCCC=O~-58~130	cyclohexanol~OC1CCCCC1~26~161	n-butyl vinyl ether~C=COCCCC~-92~94	2-ethylbutanal~CCC(C=O)CC~-89~118	2-methylpentanal~CCCC(C)C=O~-100~118	2-hexanone~CCCCC(C)=O~-55~128	1,2-epoxyhexane~CCCCC1CO1~94~110	2,5-dimethyltetrahydrofuran~CC1CCC(C)O1~-129~91	isobutyl vinyl ether~C=COCC(C)C~-112~83	1-hexen-3-ol~C=CC(O)CCC~~134	4-methylpentanal~CC(C)CCC=O~~121	2-methylcyclopentanol~CC1CCCC1O~100~148	tetramethylethylene oxide~CC1(C)OC1(C)C~~90	1-methylcyclopentanol~CC1(O)CCCC1~35~136	2-tert-butyloxirane~CC(C)(C)C1CO1~~86	3-methyl-2-pentanone~CCC(C)C(C)=O~~118	3-hexanone~CCCC(=O)CC~-55~124	3-methyl-1-penten-3-ol~C=CC(C)(O)CC~~128	5-hexen-2-ol~C=CCCC(C)O~~139	4-hexen-1-ol~CC=CCCCO~~159	ethyl isopropyl ketone~CCC(=O)C(C)C~117~118	1-cyclobutylethanol~CC(O)C1CCC1	1-prop-2-enoxypropane~C=CCOCCC~~91	cyclopentanemethanol~OCC1CCCC1~122~163	isobutyloxirane~CC(C)CC1CO1~~112	2-methyltetrahydropyran~CC1CCCCO1	3-ethyl-2,2-dimethyl-oxirane~CCC1OC1(C)C~~98	2-methyl-1-penten-3-ol~C=C(C)C(O)CC~~134	2-methyl-3-propyl-oxirane~CCCC1OC1C	3,3-dimethylbutyraldehyde~CC(C)(C)CC=O~~99	3-methylcyclopentanol~CC1CCC(O)C1~~148	4-methyl-4-penten-2-ol~C=C(C)CC(C)O~~129	2-methylpent-4-en-2-ol~C=CCC(C)(C)O~~120	2,2-dimethyltetrahydrofuran~CC1(C)CCCO1~-114~91	1-ethoxy-1-butene~CCC=COCC	oxepane~C1CCCOCC1~~118	2-hexen-1-ol~CCCC=CCO~156~172	3-methylpentanal~CCC(C)CC=O~~121	5-hexen-1-ol~C=CCCCCO~~156	4-methyl-2-penten-4-ol~CC=CC(C)(C)O~~112	3-methyltetrahydropyran~CC1CCCOC1~~109	2,3-diethyloxirane~CCC1OC1CC~~106	cyclopentyl methyl ether~COC1CCCC1~-140~105	3-methyl-3-penten-2-ol~CC=C(C)C(C)O	2-ethyltetrahydrofuran~CCC1CCCO1~~107	4-methyl-3-penten-2-ol~CC(C)=CC(C)O~~134	2-ethylcyclopropanemethanol~CCC1CC1CO	2-methyl-2-propyl-oxirane~CCCC1(C)CO1	2-isopropyl-2-methyloxirane~CC(C)C1(C)CO1~~100	3-methyl-4-penten-2-ol~C=CC(C)C(C)O~~126	2-methylpent-2-en-1-ol~CCC=C(C)CO~~168	tert-butyl vinyl ether~C=COC(C)(C)C~-112~75	5-hexen-3-ol~C=CCC(O)CC~~130	4-methyl-3-penten-1-ol~CC(C)=CCCO~~158	2,2-dimethylbutanal~CCC(C)(C)C=O~~104	isopropyl allyl ether~C=CCOC(C)C~~84	2,2-diethyloxirane~CCC1(CC)CO1~~107	1-propenyl propyl ether~CC=COCCC	(e)1-methoxy-3-methyl-1-butene~COC=CC(C)C	4-methyl-1-penten-3-ol~C=CC(O)C(C)C~87~125	4-hexen-3-ol~CC=CC(O)CC~~135	2,3-dimethylbutanal~CC(C)C(C)C=O~113~116	3-methyl-4-penten-1-ol~C=CC(C)CCO	2-methoxy-1-pentene~C=C(CCC)OC	3-methoxy-2-pentene~CC=C(CC)OC	2-methoxy-3-methyl-1-butene~C=C(OC)C(C)C	1-ethylcyclobutan-1-ol~CCC1(O)CCC1	2-methoxy-3-methyl-but-2-ene~COC(C)=C(C)C	2,4-dimethyloxolane~CC1COC(C)C1	3-ethyloxolane~CCC1CCOC1	2-ethenoxybutane~C=COC(C)CC	1-propenyl isopropyl ether~CC=COC(C)C
C6H12O2	sec-butyl acetate~CCC(C)OC(C)=O~-99~108	hexanoic acid~CCCCCC(=O)O~-4~205	butyl acetate~CCCCOC(C)=O~-77~126	diacetone alcohol~CC(=O)CC(C)(C)O~-47~168	4-methylvaleric acid~CC(C)CCC(=O)O~-33~200	tetrahydropyran-2-methanol~OCC1CCCCO1~~189	glycidyl isopropyl ether~CC(C)OCC1CO1~~138	2-ethylbutanoic acid~CCC(CC)C(=O)O~-32~193	3-methylvaleric acid~CCC(C)CC(=O)O~-42~194	methyl 2-methylbutyrate~CCC(C)C(=O)OC~~114	(2-propenyloxy)propanol~C=CCOC(C)CO	isobutyl acetate~CC(=O)OCC(C)C~-97~117	1,4-cyclohexanediol~OC1CCC(O)CC1~95~248	1,3-cyclohexanediol~OC1CCCC(O)C1~45~247	1,2-cyclohexanediol~OC1CCCCC1O~76~225	2-methylpentanoic acid~CCCC(C)C(=O)O~122~196	3,3-dimethylbutyric acid~CC(C)(C)CC(=O)O~6~184	ethyl isobutyrate~CCOC(=O)C(C)C~-98~111	Ethyl butyrate~CCCC(=O)OCC~-97~121	tert-butyl acetate~CC(=O)OC(C)(C)C~-62~98	2,3-dimethylbutanoic acid~CC(C)C(C)C(=O)O~-2~192	2,2-dimethylbutyric acid~CCC(C)(C)C(=O)O~-15~188	2-ethyl-2-methyl-1,3-dioxolane~CCC1(C)OCCO1~-82~119	isopentyl formate~CC(C)CCOC=O~-93~124	dimethyldioxane~CC1COC(C)CO1	3-ethyl-3-oxetanemethanol~CCC1(CO)COC1	methyl isovalerate~COC(=O)CC(C)C~~116	methyl pivalate~COC(=O)C(C)(C)C~~102	4-hydroxy-3-hexanone~CCC(=O)C(O)CC~~64	amyl formate~CCCCCOC=O~-73~126	methyl valerate~CCCCC(=O)OC~-91~127	2,4-dimethyl-1,3-dioxane~CC1CCOC(C)O1~~116	propyl propionate~CCCOC(=O)CC~-76~122	propyl glycidyl ether~CCCOCC1CO1	2-ethyl-4-methyl-1,3-dioxolane~CCC1OCC(C)O1~~118	4,6-dimethyl-1,3-dioxane~CC1CC(C)OCO1	2,6-dimethyl-1,4-dioxane~CC1COCC(C)O1	1,2-diethoxyethene~CCOC=COCC~~134	isopropyl propionate~CCC(=O)OC(C)C~~110	2,2,4-trimethyl-1,3-dioxolane~CC1COC(C)(C)O1~~100	4,5-dimethyl-1,3-dioxane~CC1COCOC1C~~134	1,1-diethoxyethene~C=C(OCC)OCC	2-methoxycyclopentan-1-ol~COC1CCCC1O	2-but-3-en-2-yloxyethanol~C=CC(C)OCCO	1-prop-2-enoxypropan-2-ol~C=CCOCC(C)O	2-isopropyl-1,3-dioxolane~CC(C)C1OCCO1~~119	2-methoxytetrahydropyran~COC1CCCCO1~~128	2,2-dimethyl-1,3-dioxane~CC1(C)OCCCO1~~124	3,4-epoxy-1-hexanol~CCC1OC1CCO	5-hydroxy-2-hexanone~CC(=O)CCC(C)O~34	2-propyl-1,3-dioxolane~CCCC1OCCO1~~156	neopentyl formate~CC(C)(C)COC=O	2-but-2-enoxyethanol~CC=CCOCCO	cyclohexyl hydroperoxide~OOC1CCCCC1~-20~57	4,4-dimethyl-1,3-dioxane~CC1(C)CCOCO1~~132	3-methyl-1,2-cyclopentanediol~CC1CCC(O)C1O	tetramethyl-1,2-dioxetane~CC1(C)OOC1(C)C	1-(2-methoxyethoxy)prop-1-ene~CC=COCCOC	5,5-dimethyl-1,3-dioxane~CC1(C)COCOC1~~126	methyl tetrahydrofurfuryl ether~COCC1CCCO1~~140	1-methylcyclopentane-1,2-diol~CC1(O)CCCC1O	1,2-cyclobutanedimethanol~OCC1CCC1CO	3-hydroxy-2-methylpentanal~CCC(O)C(C)C=O	1,1-dimethylpropyl formate~CCC(C)(C)OC=O~~112	3-pentyl formate~CCC(CC)OC=O	2-ethoxytetrahydrofuran~CCOC1CCCO1	6-hydroxyhexan-2-one~CC(=O)CCCCO~~227	2-methylbutyl formate~CCC(C)COC=O~~148	1,1-dimethoxy-2-methyl-prop-1-ene~COC(OC)=C(C)C	1-methylbutyl formate~CCCC(C)OC=O	1-(1-methoxyethoxy)prop-1-ene~CC=COC(C)OC	1,2-dimethylpropyl formate~CC(C)C(C)OC=O	1,1-dimethoxybut-2-ene~CC=CC(OC)OC~~126	1,2-dioxocane~C1CCCOOCC1	1,3-dioxocane~C1CCOCOCC1	ethyl ethoxymethyl ketone~CCOCC(=O)CC	3-propyloxiranemethanol~CCCC1OC1CO	3-(1-methoxyethoxy)prop-1-ene~C=CCOC(C)OC
C6H12O2S	ethyl 3-(methylthio)propionate~CCOC(=O)CCSC	butyl thioglycolate~CCCCOC(=O)CS	3-(methylthio)propyl acetate~CSCCCOC(C)=O	4-(ethylthio)butric acid~CCSCCCC(=O)O	3-mercapto-3-methylbutyl formate~CC(C)(S)CCOC=O
C6H12O2S2	2,5-dimethyl-1,4-dithiane-2,5-diol~CC1(O)CSC(C)(O)CS1~137	ethyl 2-(methyldithio)propionate~CCOC(=O)C(C)SSC
C6H12O2Si	1,1-dimethoxy-2,5-dihydrosilole~CO[Si]1(OC)CC=CC1
C6H12O3	solketal~CC1(C)OCC(CO)O1~-26~188	2-ethoxyethyl acetate~CCOCCOC(C)=O~-62~157	2-hydroxy-4-methylpentanoic acid~CC(C)CC(O)C(=O)O~76	paraldehyde~CC1OC(C)OC(C)O1~12~124	3-allyloxy-1,2-propanediol~C=CCOCC(O)CO~-95	2-hydroxyhexanoic acid~CCCCC(O)C(=O)O~60~305	4,4-dimethoxy-2-butanone~COC(CC(C)=O)OC~0	1-methoxy-2-propyl acetate~COCC(C)OC(C)=O~~146	diethylene glycol monovinyl ether~C=COCCOCCO~-50	glycerol allyl ether~C=CCOC(CO)CO	thf glycol~OCC1CCC(CO)O1~-50~265	ethyl 2-hydroxyisobutyrate~CCOC(=O)C(C)(C)O~78~150	isopropyl lactate~CC(C)OC(=O)C(C)O	tert-butyl peroxyacetate~CC(=O)OOC(C)(C)C	ethyl 3-hydroxybutyrate~CCOC(=O)CC(C)O~~185	methyl 2-methoxy-2-methylpropanoate~COC(=O)C(C)(C)OC	(2,4-dimethyl-1,3-dioxolan-2-yl)methanol~CC1COC(C)(CO)O1	6-hydroxyhexanoic acid~O=C(O)CCCCCO~40	ethyl 3-methoxypropanoate~CCOC(=O)CCOC	methyl 2,2-dimethyl-3-hydroxypropionate~COC(=O)C(C)(C)CO	1,2,3-cyclohexanetriol~OC1CCCC(O)C1O~67	(5-methyl-1,3-dioxan-5-yl)methanol~CC1(CO)COCOC1	2-ethyl-2-hydroxybutyric acid~CCC(O)(CC)C(=O)O~79	2,5-dimethoxytetrahydrofuran~COC1CCC(OC)O1~~146	propyl lactate~CCCOC(=O)C(C)O~-40~171	ethyl ethoxyacetate~CCOCC(=O)OCC~~158	butyl glycolate~CCCCOC(=O)CO	2-butoxyacetic acid~CCCCOCC(=O)O~~165	2-hydroxy-3,3-dimethylbutanoic acid~CC(C)(C)C(O)C(=O)O~191	2-methoxypropyl acetate~COC(C)COC(C)=O	ethyl 2-hydroxybutyrate~CCOC(=O)C(O)CC	methyl 4-methoxybutanoate~COCCCC(=O)OC~~163	methyl 2-hydroxy-3-methylbutanoate~COC(=O)C(O)C(C)C	1,3,3-trimethoxypropene~COC=CC(OC)OC	4-hydroperoxy-4-methylpentan-2-one~CC(=O)CC(C)(C)OO	3,3-dimethoxybutan-2-one~COC(C)(OC)C(C)=O~~146	methyl 3-hydroxy-3-methylbutanoate~COC(=O)CC(C)(C)O	2,6-dimethyl-1,3-dioxan-4-ol~CC1CC(O)OC(C)O1	ethoxymethyl propanoate~CCOCOC(=O)CC	isopropyl 3-hydroxypropanoate~CC(C)OC(=O)CCO	dimethyl (e)-1-propenyl orthoformate~CC=COC(OC)OC	dimethoxymethyl allyl ether~C=CCOC(OC)OC
C6H12O4	2,2-bis(hydroxymethyl)butanoic acid~CCC(CO)(CO)C(=O)O~101	methyl 3,3-dimethoxypropionate~COC(=O)CC(OC)OC	6-methyloxane-2,4,5-triol~CC1OC(O)CC(O)C1O	1,3-dioxane-5,5-dimethanol~OCC1(CO)COCOC1~58	methyl 2,2-(hydroxymethyl)propionate~COC(=O)C(C)(CO)CO~124	6-hydroperoxyhexanoic acid~O=C(O)CCCCCOO
C6H12O6	Glucose~OCC1OC(O)C(O)C(O)C1O~149
C6H12OS	4-mercapto-4-methylpentan-2-one~CC(=O)CC(C)(C)S	3-(ethylthio)butanal~CCSC(C)CC=O	tert-butyl thioacetate~CC(=O)SC(C)(C)C~~132	4,6-dimethyl-1,3-oxathiane~CC1CC(C)SCO1	propyl propanethioate~CCCSC(=O)CC	methyl 3-methylbutanethioate~CSC(=O)CC(C)C	butan-2-yl ethanethioate~CCC(C)SC(C)=O~~150	vinyl S-(ethylmercaptoethyl) ether~C=COCCSCC~-78	2-ethyl-5-methyl-1,3-oxathiolane~CCC1OCC(C)S1	1-(methylthio)-3-pentanone~CCC(=O)CCSC	1-ethoxy-2-(ethylthio)ethene~CCOC=CSCC	anti-2-cis-4,5-trimethyl-1,3-oxathiolane~CC1OC(C)C(C)S1
C6H12OS2	methyl o-(2-methylpropyl) dithiocarbonate~CSC(=S)OCC(C)C	1-(2-hydroxyethylthio)-2-(vinylthio)ethane~C=CSCCSCCO	1,5-dithiocan-3-ol~OC1CSCCCSC1
C6H12OSi	(propargyloxy)trimethylsilane~C#CCO[Si](C)(C)C~~110	3-trimethylsilyl-2-propyn-1-ol~C[Si](C)(C)C#CCO~64~171
C6H12S	allyl propyl sulfide~C=CCSCCC	cyclohexanethiol~SC1CCCCC1~-118~159	thiepane~C1CCCSCC1~0~155	2-ethyltetrahydrothiophene~CCC1CCCS1	2-methylthiane~CC1CCCCS1	cyclopentylmethylsulfide~CSC1CCCC1~~156	allyl isopropyl sulfide~C=CCSC(C)C	tetramethylthiirane~CC1(C)SC1(C)C	4-methylthiane~CC1CCSCC1	2-tert-butylthiirane~CC(C)(C)C1CS1	3-ethylthio-2-methyl-1-propene~C=C(C)CSCC	2-(ethylthio)-1-butene~C=C(CC)SCC	1-methylcyclopentanethiol~CC1(S)CCCC1~~138	(e) 1-ethylthio-1-butene~CCC=CSCC	(e) isopropyl-1-propenylsulfide~CC=CSC(C)C	2,2-dimethyl-thiacyclopentane~CC1(C)CCCS1	3,3-dimethyl-thiacyclopentane~CC1(C)CCSC1	3,4-dimethyl-thiacyclopentane~CC1CSCC1C	2,5-dimethylthiolane~CC1CCC(C)S1~-89~142	1-(ethylthio)-2-butene~CC=CCSCC	2,3-dimethylthiolane~CC1CCSC1C	2,4-dimethylthiolane~CC1CSC(C)C1
C6H12S2	1-propenyl propyl disulfide~CC=CSSCCC	allyl propyl disulfide~C=CCSSCCC~-15~66	(e) 1,2-di(ethylthio)ethene~CCSC=CSCC	2-isopropyl-1,3-dithiolane~CC(C)C1SCCS1	2-ethyl-1,3-dithiane~CCC1SCCCS1	2,5-dimethyl-dithiane~CC1CSC(C)CS1	2,2,4-trimethyl-1,3-dithiolane~CC1CSC(C)(C)S1	2-ethyl-2-methyl-1,3-dithiolane~CCC1(C)SCCS1
C6H12S3	2,4,6-trimethyl-1,3,5-trithiane~CC1SC(C)SC(C)S1~101~246	3,5-diethyl-1,2,4-trithiolane~CCC1SSC(CC)S1	3,3,5,5-tetramethyl-1,2,4-trithiolane~CC1(C)SSC(C)(C)S1
C6H12S4	tetrakis(methylthio)ethylene~CSC(SC)=C(SC)SC	3,3,6,6-tetramethyl-1,2,4,5-tetrathiane~CC1(C)SSC(C)(C)SS1~95
C6H12Si	1-(trimethylsilyl)propyne~CC#C[Si](C)(C)C~-69~100	trimethyl(prop-2-ynyl)silane~C#CC[Si](C)(C)C~150	1,1-dimethyl-2,5-dihydrosilole~C[Si]1(C)CC=CC1	dimethyldivinylsilane~C=C[Si](C)(C)C=C~80~82	1,1-dimethyl-silacyclopent-2-ene~C[Si]1(C)C=CCC1
C6H13N	cyclohexylamine~NC1CCCCC1~-18~134	hexamethyleneimine~C1CCCNCC1~-37~136	2-methylpiperidine~CC1CCCCN1~-4~120	1-methylpiperidine~CN1CCCCC1~-103~102	N-ethyl-2-methylallylamine~C=C(C)CNCC~~105	N-tert-butylethanimine~CC=NC(C)(C)C	3-methylpiperidine~CC1CCCNC1~174	4-methylpiperidine~CC1CCNCC1~5~126	cyclopentylmethanamine~NCC1CCCC1~~140	2-isopropyliminopropane~CC(C)=NC(C)C	N,N,2-trimethylprop-1-en-1-amine~CC(C)=CN(C)C	2-methylcyclopentanamine~CC1CCCC1N	N,N,2-trimethylpropenylamine~C=C(C)CN(C)C~~82	4-aza-3-heptene~CCC=NCCC	acetone propylimine~CCCN=C(C)C	1-methylcyclopentan-1-amine~CC1(N)CCCC1~~0	1-ethylpyrrolidine~CCN1CCCC1~103~104	2,5-dimethylpyrrolidine~CC1CCC(C)N1~~106	isobutyraldehyde ethylimine~CCC=NC(C)C	N-ethylbutan-1-imine~CCCC=NCC	N,N-dimethyl-1-buten-1-amine~CCC=CN(C)C	2,2-dimethylpyrrolidine~CC1(C)CCCN1	3,3-dimethylpyrrolidine~CC1(C)CCNC1~~115	1,2-dimethylpyrrolidine~CC1CCCN1C~~104	2,4-dimethylpyrrolidine~CC1CNC(C)C1	N-prop-2-enylpropan-1-amine~C=CCNCCC
C6H13N3	galegine~CC(C)=CCN=C(N)N~62	3-trimethylhydrazinyl-propionitrile~CN(C)N(C)CCC#N
C6H13N3O	1-nitroso-3,5-dimethylpiperazine~CC1CN(N=O)CC(C)N1
C6H13NO	2,6-dimethylmorpholine~CC1CNCC(C)O1~-85~142	4-piperidinemethanol~OCC1CCNCC1~59	4-aminocyclohexanol~NC1CCC(O)CC1~112	4-amino-4-methyl-2-pentanone~CC(=O)CC(C)(C)N~~180	2-aminocyclohexanol~NC1CCCCC1O	1-pyrrolidineethanol~OCCN1CCCC1~205	dimethylaminoethyl vinyl ether~C=COCCN(C)C	3-piperidinemethanol~OCC1CCCNC1~61	1-methyl-4-piperidinol~CN1CCC(O)CC1~29~200	2-(methoxymethyl)pyrrolidine~COCC1CCCN1	hexanamide~CCCCCC(N)=O~101~258	oxan-2-ylmethanamine~NCC1CCCCO1~136	3-hydroxy-1-methylpiperidine~CN1CCCC(O)C1	N,N-diethylacetamide~CCN(CC)C(C)=O~~199	cycloleucinol~NC1(CO)CCCC1	2-piperidinemethanol~OCC1CCCCN1~69	N-methyl-l-prolinol~CN1CCCC1CO	4-ethylmorpholine~CCN1CCOCC1~-63~145	N-methyltrimethylacetamide~CNC(=O)C(C)(C)C	N,N-dimethylbutyramide~CCCC(=O)N(C)C~-40~186	N-(4-methylpentan-2-ylidene)hydroxylamine~CC(CC(C)C)=NO~63~175	N-cyclohexylhydroxylamine~ONC1CCCCC1~137	N-isobutylacetamide~CC(=O)NCC(C)C~120~227	pinacolone oxime~CC(=NO)C(C)(C)C	N,N-dimethylisobutyramide~CC(C)C(=O)N(C)C	4-methylpentanamide~CC(C)CCC(N)=O	3,5-dimethylmorpholine~CC1COCC(C)N1~180	2,2,5-trimethyloxazolidine~CC1CNC(C)(C)O1	N-methylvaleramide~CCCCC(=O)NC~-26	N-tert-butylacetamide~CC(=O)NC(C)(C)C~97	1-ethyl-3-pyrrolidinol~CCN1CCC(O)C1	2-methoxy-piperidine~COC1CCCCN1	N-(2-methylbutan-2-yl)formamide~CCC(C)(C)NC=O	hexan-2-one oxime~CCCCC(C)=NO	N-isopropyldimethyloxaziridine~CC(C)N1OC1(C)C	n-butylacetamide~CCCCNC(C)=O~113~229	2,5-dimethylmorpholine~CC1COC(C)CN1~~145	n-propylpropanamide~CCCNC(=O)CC~154~215
C6H13NO2	6-aminohexanoic acid~NCCCCCC(=O)O~205	isoleucine~CCC(C)C(N)C(=O)O~286	leucine~CC(C)CC(N)C(=O)O~293	norleucine~CCCCC(N)C(=O)O~298	tert-leucine~CC(C)(C)C(N)C(=O)O	2-morpholinoethanol~OCCN1CCOCC1~1~220	3-amino-4-methylpentanoic acid~CC(C)C(N)CC(=O)O~197	N-methylvaline~CNC(C(=O)O)C(C)C~290	N,N-dimethylglycine ethyl ester~CCOC(=O)CN(C)C~135~151	2-(dimethylamino)ethyl acetate~CC(=O)OCCN(C)C~130	methyl 3-(dimethylamino)propionate~COC(=O)CCN(C)C~121~153	ethyl propylcarbamate~CCCNC(=O)OCC~60~192	hexanohydroxamic acid~CCCCCC(=O)NO~62	hedonal (drug)~CCCC(C)OC(N)=O	methyl butylcarbamate~CCCCNC(=O)OC	tert-butyl methylcarbamate~CNC(=O)OC(C)(C)C	(2,2-dimethyl-1,3-dioxolan-4-yl)methanamine~CC1(C)OCC(CN)O1	isopropyl ethyl urethan~CCOC(=O)NC(C)C	ethyl 3-aminobutanoate~CCOC(=O)CC(C)N	2-methylbutan-2-yl carbamate~CCC(C)(C)OC(N)=O~86	5-aminohexanoic acid~CC(N)CCCC(=O)O~172	hexyl nitrite~CCCCCCON=O	3-methoxy-N,N-dimethylpropanamide~COCCC(=O)N(C)C	ethyl 3-(methylamino)propanoate~CCOC(=O)CCNC	methyl N-butan-2-ylcarbamate~CCC(C)NC(=O)OC	4-aminohexanoic acid~CCC(N)CCC(=O)O~180
C6H13NO2S	ethionine~CCSCCC(N)C(=O)O~273
C6H13NO2Si	3-trimethylsilyl-2-oxazolidinone~C[Si](C)(C)N1CCOC1=O
C6H13NO3	isopropoxyethyl carbamate~CC(C)OCCOC(N)=O~58	2-amino-3-hydroxy-4-methylpentanoic acid~CC(C)C(O)C(N)C(=O)O	isobutyl (hydroxymethyl)carbamate~CC(C)COC(=O)NCO	4-hydroxy-N-(2-hydroxyethyl)butanamide~O=C(CCCO)NCCO	2-((2-hydroxyethyl)amino)ethyl acetate~CC(=O)OCCNCCO	2-methoxyethyl dimethylcarbamate~COCCOC(=O)N(C)C	2,2-diethoxyacetamide~CCOC(OCC)C(N)=O~82
C6H13NOS	4-morpholineethanethiol~SCCN1CCOCC1	(2-(dimethylamino)ethyl) ethanethioate~CC(=O)SCCN(C)C	o-butan-2-yl N-methylcarbamothioate~CCC(C)OC(=S)NC
C6H13NS	2-n-propylthiazolidine~CCCC1NCCS1	2-isopropylthiazolidine~CC(C)C1NCCS1
C6H13NS2	dihydro-2,4,6-trimethyl-4H-1,3,5-dithiazine~CC1NC(C)SC(C)S1~46	methyl diethyldithiocarbamate~CCN(CC)C(=S)SC~~210
C6H13O2P	2,2,5-trimethyl-1,3,5-dioxaphosphinane~CP1COC(C)(C)OC1
C6H13O3P	2-methoxy-4,6-dimethyl-1,3,2-dioxaphosphinane~COP1OC(C)CC(C)O1	2-methoxy-5,5-dimethyl-1,3,2-dioxaphosphinane~COP1OCC(C)(C)CO1
C6H13P	cyclohexylphosphine~PC1CCCCC1~~148
C6H14	hexane~CCCCCC~-95~69	2-methylpentane~CCCC(C)C~-154~60	2,3-dimethylbutane~CC(C)C(C)C~-128~58	2,2-dimethylbutane~CCC(C)(C)C~-99~50	3-methylpentane~CCC(C)CC~-163~63
C6H14N2	1,2-diaminocyclohexane~NC1CCCCC1N~44~92	cyclohexane-1,4-diamine~NC1CCC(N)CC1~259	1-aminohomopiperidine~NN1CCCCCC1~86~165	1-(2-aminoethyl)pyrrolidine~NCCN1CCCC1~219	4-(aminomethyl)piperidine~NCC1CCNCC1~25~200	N,N'-dimethylpiperazine~CN1CCN(C)CC1~-1~130	N-methylhomopiperazine~CN1CCCNCC1~~154	2,5-dimethylpiperazine~CC1CNC(C)CN1~117~164	2-(aminomethyl)cyclopentylamine~NCC1CCCC1N	2,2'-azobispropane~CC(C)N=NC(C)C	2,6-dimethylpiperazine~CC1CNCC(C)N1~116~161	1-ethylpiperazine~CCN1CCNCC1~139~156	1,3-diaminocyclohexane~NC1CCCC(N)C1	dipropyldiazene~CCCN=NCCC~~114	cyclohexylhydrazine~NNC1CCCCC1~48~196	N-cyclopentylmethanediamine~NCNC1CCCC1	1-dimethylaminovinyl-dimethyl-amine~C=C(N(C)C)N(C)C	6-methyl-1,4-diazepane~CC1CNCCNC1	acetone n-propylhydrazone~CCCNN=C(C)C	acetone isopropylhydrazone~CC(C)=NNC(C)C	1,3-dimethyl-1,3-diazinane~CN1CCCN(C)C1	1,2-dimethylhexahydropyridazine~CN1CCCCN1C	3,3-dimethyl-1-isopropyldiaziridine~CC(C)N1NC1(C)C	2,3-dimethylpiperazine~CC1NCCNC1C	N,N-dimethyl-N'-isopropyl-formamidine~CC(C)N=CN(C)C	N,N-dimethylpyrrolidin-1-amine~CN(C)N1CCCC1	n-propylhydrazone propionaldehyde~CCC=NNCCC	N,N'-dimethylbut-2-ene-1,4-diamine~CNCC=CCNC
C6H14N2O	N-(2-hydroxyethyl)piperazine~OCCN1CCNCC1~148~259	4-(2-aminoethyl)morpholine~NCCN1CCOCC1~26~205	N-nitrosodipropylamine~CCCN(CCC)N=O~~206	nitrosoethylbutylamine~CCCCN(CC)N=O	diisopropylnitrosamine~CC(C)N(N=O)C(C)C~48~194	methylamylnitrosamine~CCCCCN(C)N=O	ebna~CCN(N=O)C(C)(C)C	1-amino-2-(methoxymethyl)pyrrolidine~COCC1CCCN1N~~186	tert-amylurea~CCC(C)(C)NC(N)=O~160	piperazineethanol~OCCC1CNCCN1	dimethylaminopropyl formamide~CN(C)CCCNC=O	2-(dimethylamino)-N,N-dimethyl-ethanamide~CN(C)CC(=O)N(C)C~162~197	1-butyl-3-methylurea~CCCCNC(=O)NC	6-aminohexanamide~NCCCCCC(N)=O~50	2-(diethylamino)acetamide~CCN(CC)CC(N)=O
C6H14N2O2	lysine~NCCCCC(N)C(=O)O~114	hppn~CCCN(CC(C)O)N=O	ehbn~CCN(CCCCO)N=O	(butoxymethyl)nitrosomethylamine~CCCCOCNCN=O	1,4-piperazinedimethanol~OCN1CCN(CO)CC1	N-butan-2-yl-N-(methoxymethyl)nitrous amide~CCC(C)N(COC)N=O	n-butyl-N-(methoxymethyl)nitrous amide~CCCCN(COC)N=O	2-hydrazinyl-4-methylpentanoic acid~CC(C)CC(NN)C(=O)O
C6H14N2S	2,4,6-trimethyl-1,3,5-thiadiazinane~CC1NC(C)SC(C)N1	pentylisothiourea~CCCCCSC(=N)N	2-methylbutyl carbamimidothioate~CCC(C)CSC(=N)N
C6H14N2S2	(dimethylamino)methyl dimethylcarbamodithioate~CN(C)CSC(=S)N(C)C~38
C6H14N4	decahydropyrazino(2,3-b)pyrazine~C1CNC2NCCNC2N1~180
C6H14NO2P	N,N-diethyl-1,3,2-dioxaphospholan-2-amine~CCN(CC)P1OCCO1
C6H14O	4-methyl-2-pentanol~CC(C)CC(C)O~-90~132	1-hexanol~CCCCCCO~-46~157	diisopropyl ether~CC(C)OC(C)C~-85~68	2-hexanol~CCCCC(C)O~72~136	amyl methyl ether~CCCCCOC~~99	2-methyl-1-pentanol~CCCC(C)CO~~157	tert-amyl methyl ether~CCC(C)(C)OC~~86	tert-butyl ethyl ether~CCOC(C)(C)C~-94~73	propyl ether~CCCOCCC~-115~90	pinacolyl alcohol~CC(O)C(C)(C)C~5~120	2-ethyl-1-butanol~CCC(CC)CO~-15~155	3-methyl-2-pentanol~CCC(C)C(C)O~158	4-methyl-1-pentanol~CC(C)CCCO~~151	3-methyl-3-pentanol~CCC(C)(O)CC~-24~129	2,3-dimethyl-1-butanol~CC(C)C(C)CO~146	3,3-dimethyl-1-butanol~CC(C)(C)CCO~-60~143	3-methyl-1-pentanol~CCC(C)CCO~~153	3-hexanol~CCCC(O)CC~186	butyl ethyl ether~CCCCOCC~-124~89	1-ethoxy-2-methylpropane~CCOCC(C)C~126	2,3-dimethyl-2-butanol~CC(C)C(C)(C)O~-10~119	2,2-dimethylbutan-1-ol~CCC(C)(C)CO~-15~137	2-methyl-3-pentanol~CCC(O)C(C)C~~128	2-methyl-2-pentanol~CCCC(C)(C)O~-103~121	1-propan-2-yloxypropane~CCCOC(C)C~~82	2-ethoxybutane~CCOC(C)CC~~81	1-methoxy-2,2-dimethyl-propane~COCC(C)(C)C~~72	2-methoxy-3-methyl-butane~COC(C)C(C)C	3-methoxypentane~CCC(CC)OC	1-methoxy-3-methyl-butane~COCCC(C)C~~91	2-methoxypentane~CCCC(C)OC~~92	1-methoxy-2-methylbutane~CCC(C)COC
C6H14O2	2-butoxyethanol~CCCCOCCO~-75~171	acetal~CCOC(C)OCC~-106~102	hexylene glycol~CC(O)CC(C)(C)O~-50~198	1,2-diethoxyethane~CCOCCOCC~-74~121	1,6-hexanediol~OCCCCCCO~42~208	1-propoxy-2-propanol~CCCOCC(C)O~-80~150	3-isopropoxy-1-propanol~CC(C)OCCCO	pinacol~CC(C)(O)C(C)(C)O~43~174	2,5-hexanediol~CC(O)CCC(C)O~43~229	2-methyl-1,3-pentanediol~CCC(O)C(C)CO~~214	3-methoxy-3-methyl-1-butanol~COC(C)(C)CCO~~175	1,2-hexanediol~CCCCC(O)CO~45~234	2-isobutoxyethanol~CC(C)COCCO~~155	propoxypropanol~CCCOCCCO	2-hexyl hydroperoxide~CCCCC(C)OO	1-methoxy-2-propoxyethane~CCCOCCOC	1-propan-2-yloxypropan-2-ol~CC(O)COC(C)C~~138	3-methyl-1,5-pentanediol~CC(CCO)CCO~106	2-ethyl-2-methyl-1,3-propanediol~CCC(C)(CO)CO~40~226	3,3-dimethyl-1,2-butanediol~CC(C)(C)C(O)CO~46~206	2-sec-butoxyethanol~CCC(C)OCCO~~156	2-methyl-2,3-pentanediol~CCC(O)C(C)(C)O	2-methylpentane-1,5-diol~CC(CO)CCCO~~89	2-propylpropane-1,3-diol~CCCC(CO)CO	2-ethyl-1,3-butanediol~CCC(CO)C(C)O	3-methyl-2,4-pentanediol~CC(O)C(C)C(C)O~~212	1,1-dimethoxybutane~CCCC(OC)OC~~114	isopropyl peroxide~CC(C)OOC(C)C	2,3-hexanediol~CCCC(O)C(C)O~~205	isobutylaldehyde dimethyl acetal~COC(OC)C(C)C~-89~104	1,5-hexanediol~CC(O)CCCCO~~237	tert-butyl ethyl peroxide~CCOOC(C)(C)C	3,4-hexanediol~CCC(O)C(O)CC~90~234	hexyl hydroperoxide~CCCCCCOO	2-propan-2-ylpropane-1,3-diol~CC(C)C(CO)CO	1-propylperoxypropane~CCCOOCCC	2,2-dimethylbutane-1,3-diol~CC(O)C(C)(C)CO~80	1,3-dimethoxybutane~COCCC(C)OC~~118	2,3-dimethylbutane-1,2-diol~CC(C)C(C)(O)CO~~96	2,2-dimethoxybutane~CCC(C)(OC)OC	2,4-hexanediol~CCC(O)CC(C)O~~206	3-hexyl hydroperoxide~CCCC(CC)OO	3-methoxy-2,2-dimethylpropan-1-ol~COCC(C)(C)CO	1,3-hexanediol~CCCC(O)CCO	4-methylpentane-1,4-diol~CC(C)(O)CCCO~~218	1,4-dimethoxybutane~COCCCCOC	3-methylpentane-2,3-diol~CCC(C)(O)C(C)O~43	1,4-hexanediol~CCC(O)CCCO	3-methylpentane-1,3-diol~CCC(C)(O)CCO	2,2-dimethylbutane-1,4-diol~CC(C)(CO)CCO	4-methoxypentan-1-ol~COC(C)CCCO~~186	2-ethylbutane-1,2-diol~CCC(O)(CC)CO~~200
C6H14O2S	1,1'-thiobis(2-propanol)~CC(O)CSCC(C)O	3,3'-thiodipropanol~OCCCSCCCO	2,2'-thiobis(1-propanol)~CC(CO)SC(C)CO
C6H14O2S2	3,6-dithia-1,8-octanediol~OCCSCCSCCO~65	3,6-dioxa-1,8-octanedithiol~SCCOCCOCCS
C6H14O2Si	3-(trimethylsilyl)propionic acid~C[Si](C)(C)CCC(=O)O~22	trimethylsilylmethyl acetate~CC(=O)OC[Si](C)(C)C~~136	trimethylsilyl propionate~CCC(=O)O[Si](C)(C)C	methyl(trimethylsilyl)acetate~COC(=O)C[Si](C)(C)C
C6H14O3	niax ppg~CC(O)COC(C)CO~60	2-(2-ethoxyethoxy)ethanol~CCOCCOCCO~-76~202	trimethylolpropane~CCC(CO)(CO)CO~60	diglyme~COCCOCCOC~-64~162	dipropylene glycol~CCC(O)OC(O)CC~~231	1,1'-oxydi-2-propanol~CC(O)COCC(C)O~-40~233	1,2,6-hexanetriol~OCCCCC(O)CO~33~170	2,2-diethoxyethanol~CCOC(CO)OCC~~167	trimethyl orthopropionate~CCC(OC)(OC)OC	3-methylpentane-1,3,5-triol~CC(O)(CCO)CCO	2-tert-butylperoxyethanol~CC(C)(C)OOCCO	3-(hydroxymethyl)pentane-2,4-diol~CC(O)C(CO)C(C)O	1,1,3-trimethoxypropane~COCCC(OC)OC~~46	1,2,3-trimethoxypropane~COCC(COC)OC~~148	1,2,3-hexanetriol~CCCC(O)C(O)CO~66	1,2,5-hexanetriol~CC(O)CCC(O)CO	2,3,4-hexanetriol~CCC(O)C(O)C(C)O
C6H14O3S	dipropyl sulfite~CCCOS(=O)OCCC~~192
C6H14O3Si	allyltrimethoxysilane~C=CC[Si](OC)(OC)OC~~147	1,1-dimethyl-1-sila-2,5,8-trioxacyclooctane~C[Si]1(C)OCCOCCO1
C6H14O4	triethylene glycol~OCCOCCOCCO~-9~289	1,1,1,2-tetramethoxyethane~COCC(OC)(OC)OC
C6H14OS	4-mercapto-4-methyl-2-pentanol~CC(O)CC(C)(C)S	3-mercaptohexanol~CCCC(S)CCO	6-mercapto-1-hexanol~OCCCCCCS	4-methoxy-2-methyl-2-butanethiol~COCCC(C)(C)S
C6H14OS2	1,3-bis(methylthio)-2-methoxypropane~COC(CSC)CSC
C6H14OSi	isopropenyloxytrimethylsilane~C=C(C)O[Si](C)(C)C~42~94	ethoxydimethylvinylsilane~C=C[Si](C)(C)OCC~~99	allyloxytrimethylsilane~C=CCO[Si](C)(C)C~98~101	3-(trimethylsilyl)allyl alcohol~C[Si](C)(C)C=CCO	2,2-dimethyl-1,2-oxasilinane~C[Si]1(C)CCCCO1~124	trimethyl(prop-1-enoxy)silane~CC=CO[Si](C)(C)C~~100
C6H14S	propyl sulfide~CCCSCCC~-103~143	2-(ethylthio)butane~CCSC(C)CC~132~134	butyl ethyl sulfide~CCCCSCC~-95~144	isopropyl sulfide~CC(C)SC(C)C~-78~120	1-hexanethiol~CCCCCCS~-81~153	amyl methyl sulfide~CCCCCSC~-94~148	tert-butyl ethyl sulfide~CCSC(C)(C)C~-86~120	isopropyl n-propyl sulfide~CCCSC(C)C~~132	5-methyl-2-thiahexane~CSCCC(C)C	2-methyl-2-pentanethiol~CCCC(C)(C)S~~125	ethyl isobutyl sulfide~CCSCC(C)C~~134	3-hexanethiol~CCCC(S)CC~~57	2-methylpentane-3-thiol~CCC(S)C(C)C~~136	3-methylpentane-3-thiol~CCC(C)(S)CC	2,3-dimethyl-2-butanethiol~CC(C)C(C)(C)S~~126	4,4-dimethyl-2-thiapentane~CSCC(C)(C)C	3-methyl-2-thiahexane~CCCC(C)SC~~136	3,4-dimethyl-2-thiapentane~CSC(C)C(C)C	2-methyl-1-pentanethiol~CCCC(C)CS~~144	2-hexanethiol~CCCCC(C)S~-147~139	4-methyl-1-pentanethiol~CC(C)CCCS~~145	4-methyl-2-thiahexane~CCC(C)CSC
C6H14S2	propyl disulfide~CCCSSCCC~-85~196	methyl pentyl disulfide~CCCCCSSC	isopropyl disulfide~CC(C)SSC(C)C~-69~177	3,6-dithiaoctane~CCSCCSCC~180~217	1,6-hexanedithiol~SCCCCCCS~-21~237	acetaldehyde diethyl mercaptal~CCSC(C)SCC	isopropyl propyl disulfide~CCCSSC(C)C~~132	2,7-dithiaoctane~CSCCCCSC	ethyl n-butyl disulphide~CCCCSSCC~-95~144
C6H14S3	dipropyl trisulfide~CCCSSSCCC
C6H14S4	dipropyl tetrasulfide~CCCSSSSCCC~~127
C6H14Si	allyltrimethylsilane~C=CC[Si](C)(C)C~~85	1,1-dimethyl-1-silacyclopentane~C[Si]1(C)CCCC1	1,1,3-trimethylsiletane~CC1C[Si](C)(C)C1~~96	1,1,2-trimethyl-1-silacyclobutane~CC1CC[Si]1(C)C
C6H15N	triethylamine~CCN(CC)CC~-115~89	diisopropylamine~CC(C)NC(C)C~-61~84	N,N-dimethylbutylamine~CCCCN(C)C~96	1,3-dimethylbutylamine~CC(C)CC(C)N~156	ethylbutylamine~CCCCNCC~-78~105	hexylamine~CCCCCCN~-21~132	3,3-dimethylbutan-2-amine~CC(N)C(C)(C)C~-20~101	dipropylamine~CCCNCCC~-63~108	2-ethylbutylamine~CCC(CC)CN~125	2-hexanamine~CCCCC(C)N~~116	2-methylamylamine~CCCC(C)CN~~104	N-methylisoamylamine~CNCCC(C)C~~104	3,3-dimethylbutylamine~CC(C)(C)CCN~~113	N,N,2-trimethylpropan-2-amine~CN(C)C(C)(C)C~282	N-isopropylpropylamine~CCCNC(C)C~~96	N-methylpentylamine~CCCCCNC~~117	N-tert-butylethylamine~CCNC(C)(C)C~~86	N-ethylbutan-2-amine~CCNC(C)CC~~97	N-methylpentan-2-amine~CCCC(C)NC	3-methylpentan-2-amine~CCC(C)C(C)N~~106	N,2,2-trimethylpropan-1-amine~CNCC(C)(C)C	N,N-dimethyl-2-butanamine~CCC(C)N(C)C~~93	N,N-dimethylisobutylamine~CC(C)CN(C)C~80	3-hexanamine~CCCC(N)CC~~116	isohexylamine~CC(C)CCCN~-94~124	1,1-dimethylbutylamine~CCCC(C)(C)N~~102	N-ethyl-N-methyl-propan-1-amine~CCCN(C)CC~~92	2,3-dimethylbutan-2-amine~CC(C)C(C)(C)N~~174	ethyl isobutyl amine~CCNCC(C)C~~89	methyl-1,2-dimethylpropylamine~CNC(C)C(C)C	2-methylpentan-3-amine~CCC(N)C(C)C	2,3-dimethylbutan-1-amine~CC(C)C(C)CN	methylethylisopropylamine~CCN(C)C(C)C~~92	(3-methylpentyl)amine~CCC(C)CCN	3-methylpentan-3-amine~CCC(C)(N)CC	N-methylpentan-3-amine~CCC(CC)NC~~106
C6H15N2OP	2-ethoxy-1,3-dimethyl-1,3,2-diazaphospholidine~CCOP1N(C)CCN1C
C6H15N3	1-piperazineethanamine~NCCN1CCNCC1~-18~225	1,3,5-trimethyl-1,3,5-triazinane~CN1CN(C)CN(C)C1~~158	1,4,7-triazacyclononane~C1CNCCNCCN1~62	1,2,4-trimethyl-1,2,4-triazinane~CN1CCN(C)N(C)C1	1,1,2,3,3-pentamethylguanidine~CN=C(N(C)C)N(C)C
C6H15N3O	3-(dimethylamino)propylurea~CN(C)CCCNC(N)=O	1-amino-4-(2-hydroxyethyl)piperazine~NN1CCN(CCO)CC1~104
C6H15NO	2-(diethylamino)ethanol~CCN(CC)CCO~-70~162	4-amino-4-methyl-2-pentanol~CC(O)CC(C)(C)N	dmamp~CN(C)C(C)(C)CO~19~160	2-(tert-butylamino)ethanol~CC(C)(C)NCCO~44~180	2-(butylamino)ethanol~CCCCNCCO~-2~199	6-amino-1-hexanol~NCCCCCCO~57	3-isopropoxypropylamine~CC(C)OCCCN	leucinol~CC(C)CC(N)CO~57	tert-leucinol~CC(C)(C)C(N)CO~32	2-isobutylaminoethanol~CC(C)CNCCO~~199	2-amino-1-hexanol~CCCCC(N)CO	isoleucinol~CCC(C)C(N)CO~35	(2-ethoxy-ethyl)-ethyl-amine~CCNCCOCC~~132	2-ethoxy-N,N-dimethyl-ethanamine~CCOCCN(C)C	N,N-dipropylhydroxylamine~CCCN(O)CCC
C6H15NO2	diisopropanolamine~CC(O)CNCC(C)O~44~250	N-ethyldiethanolamine~CCN(CCO)CCO~-50~248	2,2-diethoxyethylamine~CCOC(CN)OCC~-78~163	dimethylaminoethoxyethanol~CN(C)CCOCCO~~200	3-(3-hydroxy-propylamino)-propan-1-ol~OCCCNCCCO	2,2-dimethoxy-N,N-dimethyl-ethanamine~COC(CN(C)C)OC	bis(2-methoxyethyl)amine~COCCNCCOC~~170	1,1-dimethoxy-N,N-dimethyl-ethanamine~COC(C)(OC)N(C)C~~119	3-(2-methoxyethoxy)propylamine~COCCOCCCN	4-aminobutyraldehyde dimethyl acetal~COC(CCCN)OC	4-methoxy-4-amino-2-pentanol~COC(C)(N)CC(C)O	1-(2-hydroxyethylamino)butan-2-ol~CCC(O)CNCCO
C6H15NO2Si	trimethylsilyl N,N-dimethylcarbamate~CN(C)C(=O)O[Si](C)(C)C
C6H15NO3	triethanolamine~OCCN(CCO)CCO~22~350	2-(2-(2-aminoethoxy)ethoxy)ethanol~NCCOCCOCCO
C6H15NOSi	N-methyl-N-(trimethylsilyl)acetamide~CC(=O)N(C)[Si](C)(C)C
C6H15NS	2-(diethylamino)ethanethiol~CCN(CC)CCS	2-(butylamino)ethanethiol~CCCCNCCS
C6H15NSi	allylaminotrimethylsilane~C=CCN[Si](C)(C)C
C6H15O2P	diethyl ethylphosphonite~CCOP(CC)OCC
C6H15O3P	triethyl phosphite~CCOP(OCC)OCC~-112~158	diisopropyl phosphite~CC(C)O[PH](=O)OC(C)C	dipropyl hydrogen phosphite~CCCOP(O)OCCC~60
C6H15P	triethylphosphine~CCP(CC)CC~-88~129
C6H15PS3	triethyl trithiophosphite~CCSP(SCC)SCC~-31
C6H16N2	N,N-diethylethylenediamine~CCN(CC)CCN~185	1,6-hexanediamine~NCCCCCCN~39~197	temed~CN(C)CCN(C)C~-58~121	N-isopropyl-1,3-propanediamine~CC(C)NCCCN~~162	N,N,N'-trimethyl-1,3-propanediamine~CNCCCN(C)C~~141	1,5-diamino-2-methylpentane~CC(CN)CCCN	n-propyl-1,3-propanediamine~CCCNCCCN~~172	N,N'-diethylethylenediamine~CCNCCNCC~~146	N,N-dimethyl-N'-ethylethylenediamine~CCNCCN(C)C~~134	n-butylethylenediamine~CCCCNCCN	1,1-diisopropylhydrazine~CC(C)N(N)C(C)C	N,N'-dimethylbutane-1,4-diamine~CNCCCCNC~~168	1,2-dipropylhydrazine~CCCNNCCC	propyltrimethylhydrazine~CCCN(C)N(C)C	2-methylpentane-2,4-diamine~CC(N)CC(C)(C)N	N'-butan-2-ylethane-1,2-diamine~CCC(C)NCCN	1,2-diisopropylhydrazine~CC(C)NNC(C)C~~125	1,1-dipropylhydrazine~CCCN(N)CCC	2,3-dimethylbutane-2,3-diamine~CC(C)(N)C(C)(C)N	N,N-diethyl-N',N'-dimethylhydrazine~CCN(CC)N(C)C	N,N'-diethyl-N,N'-dimethylhydrazine~CCN(C)N(C)CC	1,1,2-trimethyl-2-propan-2-ylhydrazine~CC(C)N(C)N(C)C
C6H16N2O	2,2'-oxybis(N-methylethanamine)~CNCCOCCNC	N-(3-hydroxypropyl)-1,2-propanediamine~CC(N)CNCCCO	2-(2-amino-2-methyl-propylamino)-ethanol~CC(C)(N)CNCCO
C6H16N2O2	N,N'-bis(2-hydroxyethyl)ethylenediamine~OCCNCCNCCO~100	1,8-diamino-3,6-dioxaoctane~NCCOCCOCCN
C6H16N4	1,2,4,5-tetramethyl-1,2,4,5-tetraazinane~CN1CN(C)N(C)CN1C
C6H16O2SSi	3-mercaptopropylmethyldimethoxysilane~CO[Si](C)(CCCS)OC
C6H16O2Si	diethoxydimethylsilane~CCO[Si](C)(C)OCC~-87~113	3-(trimethylsilyl)-1,2-propanediol~C[Si](C)(C)CC(O)CO
C6H16O3Si	propyltrimethoxysilane~CCC[Si](OC)(OC)OC~~142
C6H16OSi	3-(trimethylsilyl)-1-propanol~C[Si](C)(C)CCCO~~141	triethylsilanol~CC[Si](O)(CC)CC~~154	propoxytrimethylsilane~CCCO[Si](C)(C)C~~102	tert-butyldimethylsilanol~CC(C)(C)[Si](C)(C)O
C6H16OSi2	2,2,5,5-tetramethyl-1,2,5-oxadisilolane~C[Si]1(C)CC[Si](C)(C)O1~~124
C6H16P2	1,2-bis(dimethylphosphino)ethane~CP(C)CCP(C)C~0~188
C6H16SSi	3-trimethylsilylpropane-1-thiol~C[Si](C)(C)CCCS
C6H16Si	diethyl(dimethyl)silane~CC[Si](C)(C)CC~~96	trimethyl(propyl)silane~CCC[Si](C)(C)C	isopropyltrimethylsilane~CC(C)[Si](C)(C)C
C6H16Si2	1,1,3,3-tetramethyl-1,3-disiletane~C[Si]1(C)C[Si](C)(C)C1
C6H17N3	norspermidine~NCCCNCCCN~-5~220	N,N-dimethyldiethylenetriamine~CN(C)CCNCCN	N-(2-aminoethyl)butane-1,4-diamine~NCCCCNCCN	bis(2-aminopropyl)amine~CC(N)CNCC(C)N
C6H17N3O	N,N-bis(2-aminoethyl)ethanolamine~NCCN(CCN)CCO
C6H17NOSi	(3-aminopropyl)dimethylmethoxysilane~CO[Si](C)(C)CCCN	o-(tert-butyldimethylsilyl)hydroxylamine~CC(C)(C)[Si](C)(C)ON~64
C6H17NSi	N-(trimethylsilylmethyl)ethanamine~CCNC[Si](C)(C)C	dimethyl(trimethylsilylmethyl)amine~CN(C)C[Si](C)(C)C
C6H17NSi2	2,2,5,5-tetramethyl-1,2,5-azadisilolidine~C[Si]1(C)CC[Si](C)(C)N1
C6H18N2Si	bis(dimethylamino)dimethylsilane~CN(C)[Si](C)(C)N(C)C~-98~128	bis(ethylamino)dimethylsilane~CCN[Si](C)(C)NCC~~138
C6H18N2Si2	bis(trimethylsilyl)diazene~C[Si](C)(C)N=N[Si](C)(C)C
C6H18N3P	hexamethylphosphorous triamide~CN(C)P(N(C)C)N(C)C~-44
C6H18N4	triethylenetetramine~NCCNCCNCCN~12~266	tris(2-aminoethyl)amine~NCCN(CCN)CCN~~98
C6H18O2Si2	pentamethylmethoxydisiloxane~CO[Si](C)(C)O[Si](C)(C)C
C6H18OSi2	hexamethyldisiloxane~C[Si](C)(C)O[Si](C)(C)C~-68~101
C6H18SSi2	bis(trimethylsilyl)sulfide~C[Si](C)(C)S[Si](C)(C)C~~162
C6H18Si2	hexamethyldisilane~C[Si](C)(C)[Si](C)(C)C~14~113
C6H19NOSi2	N,o-bis(trimethylsilyl)hydroxylamine~C[Si](C)(C)NO[Si](C)(C)C
C6H19NSi2	hexamethyldisilazane~C[Si](C)(C)N[Si](C)(C)C~-78~125
C6H2	1,3,5-hexatriyne~C#CC#CC#C
C6H20N2Si2	1,2-bis(trimethylsilyl)hydrazine~C[Si](C)(C)NN[Si](C)(C)C
C6H20Si3	trimethyl(trimethylsilylsilyl)silane~C[Si](C)(C)[SiH2][Si](C)(C)C
C6H2N2S	3,4-dicyanothiophene~N#CC1=CSC=C1C#N	2,5-dicyanothiophene~N#CC1=CC=C(C#N)S1
C6H2O4	2,4-hexadiynedioic acid~O=C(O)C#CC#CC(=O)O
C6H3NO2	2-furanglyoxylonitrile~N#CC(=O)C1=CC=CO1~234
C6H3P	triethynylphosphane~C#CP(C#C)C#C
C6H4	benzyne~C1#CC=CC=C1	hex-3-en-1,5-diyne~C#CC=CC#C
C6H4N2	3-cyanopyridine~N#CC1=CC=CN=C1~50~203	4-cyanopyridine~N#CC1=CC=NC=C1~79~186	2-cyanopyridine~N#CC1=CC=CC=N1~29~224
C6H4N2O	benzofurazan~C1=CC2=NON=C2C=C1~53	1,2,3-benzoxadiazole~C1=CC=C2ON=NC2=C1
C6H4N2O2	1,4-dinitrosobenzene~O=NC1=CC=C(N=O)C=C1~179	1,2-dinitrosobenzene~O=NC1=CC=CC=C1N=O~68	succinylnitrile~N#CC(=O)CCC(=O)C#N
C6H4N2OS	oxazolobpyridinethiol~S=C1NC2=NC=CC=C2O1
C6H4N2S	2,1,3-benzothiadiazole~C1=CC2=NSN=C2C=C1~44~206	1,2,3-benzothiadiazole~C1=CC=C2SN=NC2=C1~295	3-isothiocyanatopyridine~S=C=NC1=CC=CN=C1~107~232
C6H4N4	2-amino-1-propene-1,1,3-tricarbonitrile~N#CCC(N)=C(C#N)C#N~172	pteridine~C1=CN=C2N=CN=CC2=N1~140	pyrazino(2,3-b)pyrazine~C1=CN=C2N=CC=NC2=N1
C6H4O	2,3-diethynyloxirane~C#CC1OC1C#C	2,4-cyclopentadien-1-ylidenemethanone~O=C=C1C=CC=C1
C6H4O2	p-benzoquinone~O=C1C=CC(=O)C=C1~113~180	o-benzoquinone~O=C1C=CC=CC1=O
C6H4O2S	thiophene-2,5-dicarbaldehyde~O=CC1=CC=C(C=O)S1~114
C6H4O3	furan-2,5-dicarbaldehyde~O=CC1=CC=C(C=O)O1~190	ethylene maleic anhydride~O=C1OC(=O)C2=C1CC2~235
C6H4O3S	thiophene-2-glyoxylic acid~O=C(O)C(=O)C1=CC=CS1~92
C6H4O4	2,5-dihydroxy-1,4-benzoquinone~O=C1C=C(O)C(=O)C=C1O~211	coumalic acid~O=C1C=CC(C(=O)O)=CO1~208
C6H4S	2,3-diethynylthiirane~C#CC1SC1C#C	cyclopenta-2,4-dien-1-ylidenemethanethione~S=C=C1C=CC=C1
C6H4S2	1,4-dithiapentalene~C1=CC2=C(C=CS2)S1~56	thieno(2,3-b)thiophene~C1=CC2=C(S1)SC=C2	dithio-p-benzoquinone~S=C1C=CC(=S)C=C1	1,5-thiophthene~C1=CC2=CSC=C2S1	benzodithiete~C1=CC=C2SSC2=C1
C6H4S4	tetrathiafulvalene~C1=CSC(=C2SC=CS2)S1~119
C6H5N	cyclopentadienecarbonitrile~N#CC1=CC=CC1	azacyclohepta-1,2,4,6-tetraene~C1=CC=CC=CN=1
C6H5N3	1H-benzotriazole~C1=CC2=NNN=C2C=C1~100	2-amino-5-cyanopyridine~N#CC1=CNC(=N)C=C1~164	4-azabenzimidazole~C1=CN=C2N=CNC2=C1~150	5-azabenzimidazole~C1=CC2=C(C=N1)NC=N2~172	imidazo(1,2-b)pyridazine~C1=CC2=NC=CN2N=C1
C6H5N3O	4-hydroxybenzotriazole~OC1=C2NN=NC2=CC=C1~216	1,2,4-triazolo(4,3-a)pyridin-3(2H)-one~OC1=NN=C2C=CC=CN12~229	1-hydroxybenzotriazole~ON1N=NC2=CC=CC=C21~158
C6H5N3S	2,1,3-benzothiadiazol-4-amine~NC1=CC=CC2=NSN=C12~68
C6H5NO	2-pyridinecarboxaldehyde~O=CC1=CC=CC=N1~150~181	4-pyridinecarboxaldehyde~O=CC1=CC=NC=C1~80	3-pyridinecarboxaldehyde~O=CC1=CC=CN=C1~226	nitrosobenzene~O=NC1=CC=CC=C1~68	2-(furan-2-yl)acetonitrile~N#CCC1=CC=CO1~~78
C6H5NO2	nicotinic acid~O=C(O)C1=CC=CN=C1~237	4-nitrosophenol~O=NC1=CC=C(O)C=C1~144	picolinic acid~O=C(O)C1=CC=CC=N1~137	isonicotinic acid~O=C(O)C1=CC=NC=C1~318	2-nitrosophenol~O=NC1=CC=CC=C1O	5-iminocyclohex-2-ene-1,4-dione~N=C1CC(=O)C=CC1=O
C6H5NO2S	2-mercaptonicotinic acid~O=C(O)C1=CC=CNC1=S~270
C6H5NO3	6-hydroxynicotinic acid~O=C1C=CC(C(=O)O)=CN1~310	2-hydroxynicotinic acid~O=C(O)C1=CC=CNC1=O~248	3-hydroxypicolinic acid~O=C(O)C1=NC=CC=C1O~214
C6H5NS	2-thiopheneacetonitrile~N#CCC1=CC=CS1~50~118	3-thiopheneacetonitrile~N#CCC1=CSC=C1~~124	3-methylthiophene-2-carbonitrile~CC1=C(C#N)SC=C1
C6H6	Benzene~C1=CC=CC=C1~6~80	fulvene~C=C1C=CC=C1	hexa-1,3-dien-5-yne~C#CC=CC=C~-81~84	1,5-hexadiyne~C#CCCC#C~-6~88	3,4-dimethylenecyclobut-1-ene~C=C1C=CC1=C~~72	benzvalene~C1=CC2C3C1C23	2,4-hexadiyne~CC#CC#CC~65~130	divinylacetylene~C=CC#CC=C~-88~85	dewar benzene~C1=CC2C=CC12	1,2,3-trimethylidenecyclopropane~C=C1C(=C)C1=C	1,3-hexadiyne~C#CC#CCC	1,4-hexadiyne~C#CCC#CC~~81	1,2,4,5-hexatetraene~C=C=CC=C=C	hexa-1,2-diene-5-yne~C#CCC=C=C	prismane~C12C3C1C1C2C31	3-cycloprop-2-en-1-ylcyclopropene~C1=CC1C1C=C1
C6H6N2	hex-2-enedinitrile~N#CC=CCCC#N~74	2-methyleneglutaronitrile~C=C(C#N)CCC#N~134	1,2-cyclobutanedicarbonitrile~N#CC1CCC1C#N~48	3-hexenedinitrile~N#CCC=CCC#N~76	2-vinylpyrazine~C=CC1=NC=CN=C1	p-benzoquinone diimine~N=C1C=CC(=N)C=C1
C6H6N2O	nicotinamide~NC(=O)C1=CC=CN=C1~129	picolinaldoxime~O=NC=C1C=CC=CN1~113	acetylpyrazine~CC(=O)C1=NC=CN=C1~77~80	picolinamide~NC(=O)C1=CC=CC=N1~108~143	ethoxymethylenemalononitrile~CCOC=C(C#N)C#N~66	pyridine-4-aldoxime~O=NC=C1C=CNC=C1~132	isonicotinamide~NC(=O)C1=CC=NC=C1~156	dipropargylnitrosamine~C#CCN(CC#C)N=O	N-(pyridin-3-ylmethylidene)hydroxylamine~ON=CC1=CC=CN=C1~150	4-nitrosoaniline~NC1=CC=C(N=O)C=C1~174
C6H6N2O2	urocanic acid~O=C(O)C=CC1=CN=CN1~227	5-aminopicolinic acid~NC1=CN=C(C(=O)O)C=C1~218	1,4-benzoquinone dioxime~O=NC1=CC=C(NO)C=C1~243	1,1-dicyanoethyl acetate~CC(=O)OC(C)(C#N)C#N~70	2-aminonicotinic acid~NC1=NC=CC=C1C(=O)O~308	5-methyl-2-pyrazinecarboxylic acid~CC1=NC=C(C(=O)O)N=C1~164	6-aminonicotinic acid~NC1=NC=C(C(=O)O)C=C1~312	4-aminonicotinic acid~NC1=C(C(=O)O)C=NC=C1~328	3-aminoisonicotinic acid~NC1=C(C(=O)O)C=CN=C1	methyl pyrazine-2-carboxylate~COC(=O)C1=NC=CN=C1~59	5-aminonicotinic acid~NC1=CC(C(=O)O)=CN=C1
C6H6N2S	thioisonicotinamide~NC(=S)C1=CC=NC=C1~210	thionicotinamide~NC(=S)C1=CC=CN=C1~192	2-pyridinecarbothioamide~N=C(S)C1=CC=CC=N1~137
C6H6N4	2,2′,2′′-nitrilotriacetonitrile~N#CCN(CC#N)CC#N~126	1-aminobenzotriazole~NN1N=NC2=CC=CC=C21~84	5-aminobenzotriazole~NC1=CC2=NNN=C2C=C1~160	6-methylpurine~CC1=C2NC=NC2=NC=N1~236	(4-methylpyrimidin-2-yl)cyanamide~CC1=NC(NC#N)=NC=C1	n(9)-methylpurine~CN1C=NC2=CN=CN=C21~164	7-methylpurine~CN1C=NC2=NC=NC=C21
C6H6O	Phenol~OC1=CC=CC=C1~41~182	propargyl ether~C#CCOCC#C~~120	vinylfuran~C=CC1=CC=CO1~-94~101	benzeneoxide~C1=CC2OC2C=C1	oxepin~C1=CC=COC=C1	2,4-cyclohexadienone~O=C1C=CC=CC1	2,5-cyclohexadienone~O=C1C=CCC=C1	4-hexen-1-yn-3-one~C#CC(=O)C=CC	4,5-hexadien-2-yn-1-ol~C=C=CC#CCO
C6H6O2	hydroquinone~OC1=CC=C(O)C=C1~173~288	resorcinol~OC1=CC=CC(O)=C1~110~280	benzene-1,2-diol~OC1=CC=CC=C1O~105~246	2-acetylfuran~CC(=O)C1=CC=CO1~28~175	5-methylfurfural~CC1=CC=C(C=O)O1~171~186	mucondialdehyde~O=CC=CC=CC=O~117	propargyl acrylate~C#CCOC(=O)C=C	2,4-hexadiyne-1,6-diol~OCC#CC#CCO~112	5-ethylidenefuran-2-one~CC=C1C=CC(=O)O1	4-hydroxycyclohexa-2,5-dien-1-one~O=C1C=CC(O)C=C1~169	3,4-dimethyl-3-cyclobutene-1,2-dione~CC1=C(C)C(=O)C1=O	2-cyclohexene-1,4-dione~O=C1C=CC(=O)CC1	hexa-1,5-diene-3,4-dione~C=CC(=O)C(=O)C=C
C6H6O2S	2-thiopheneacetic acid~O=C(O)CC1=CC=CS1~64	methyl thiophene-2-carboxylate~COC(=O)C1=CC=CS1	3-thiopheneacetic acid~O=C(O)CC1=CSC=C1~80	3,4-ethylenedioxythiophene~C1=C2OCCOC2=CS1	methyl 2-thiofuroate~CSC(=O)C1=CC=CO1	3-methyl-2-thiophenecarboxylic acid~CC1=C(C(=O)O)SC=C1~144	5-methyl-2-thiophenecarboxylic acid~CC1=CC=C(C(=O)O)S1~138	2-acetyl-3-hydroxythiophene~CC(=O)C1=C(O)C=CS1	2-(2-furanylthio)acetaldehyde~O=CCSC1=CC=CO1
C6H6O3	phloroglucinol~OC1=CC(O)=CC(O)=C1~216	pyrogallol~OC1=CC=CC(O)=C1O~126~307	maltol~CC1=C(O)C(=O)C=CO1~162	5-hydroxymethylfurfural~O=CC1=CC=C(CO)O1~32~115	1,2,4-benzenetriol~OC1=CC(O)=C(O)C=C1~140	4-hydroxy-6-methyl-2-pyrone~CC1=CC(O)=CC(=O)O1~185	2,3-dimethylmaleic anhydride~CC1=C(C)C(=O)OC1=O~96~223	methyl 2-furoate~COC(=O)C1=CC=CO1~~181	methyl furan-3-carboxylate~COC(=O)C1=COC=C1	5-hydroxy-3-vinyl-2(5H)-furanone~C=CC1=CC(O)OC1=O	5-methyl-2-furoic acid~CC1=CC=C(C(=O)O)O1	2-furanacetic acid~O=C(O)CC1=CC=CO1~68	3-methyl-2-furoic acid~CC1=C(C(=O)O)OC=C1~134	cyclobutane-1,2-dicarboxylic anhydride~O=C1OC(=O)C2CCC12~78	isomaltol~CC(=O)C1=C(O)C=CO1~100	2-methyl-3-furoic acid~CC1=C(C(=O)O)C=CO1~101	6-oxo-trans,trans-2,4-hexadienoic acid~O=CC=CC=CC(=O)O	5-methylfuran-3-carboxylic acid~CC1=CC(C(=O)O)=CO1	1,4,7-trioxonine~C1=COC=COC=CO1
C6H6O4	dimethyl acetylenedicarboxylate~COC(=O)C#CC(=O)OC~52~199	kojic acid~O=C1C=C(CO)OC=C1O~154	3,4-dimethoxy-3-cyclobutene-1,2-dione~COC1=C(OC)C(=O)C1=O~55	3-methylenecyclopropane-1,2-dicarboxylic acid~C=C1C(C(=O)O)C1C(=O)O~200	2,4-hexadienedioic acid~O=C(O)C=CC=CC(=O)O~301~320	3,5-dihydroxy-2-methyl-4-pyrone~CC1=C(O)C(=O)C(O)=CO1~158
C6H6OS	4-mercaptophenol~OC1=CC=C(S)C=C1~30	2-acetylthiophene~CC(=O)C1=CC=CS1~10~215	3-acetylthiophene~CC(=O)C1=CSC=C1~60~210	5-methyl-2-thiophenecarboxaldehyde~CC1=CC=C(C=O)S1~185	2-mercaptophenol~OC1=CC=CC=C1S~6~217	3-methyl-2-thiophenecarboxaldehyde~CC1=C(C=O)SC=C1~261	3-hydroxythiophenol~OC1=CC(S)=CC=C1	benzenesulfenic acid~OSC1=CC=CC=C1
C6H6S	benzenethiol~SC1=CC=CC=C1~-15~169	dipropargyl sulfide~C#CCSCC#C~4	2-vinylthiophene~C=CC1=CC=CS1~~141
C6H6S2	1,4-benzenedithiol~SC1=CC=C(S)C=C1~98	1,2-benzenedithiol~SC1=CC=CC=C1S~28~238	1,3-benzenedithiol~SC1=CC=CC(S)=C1~27~245
C6H7N	Aniline~NC1=CC=CC=C1~-6~184	4-methylpyridine~CC1=CC=NC=C1~4~145	2-methylpyridine~CC1=CC=CC=N1~-67~129	3-methylenecyclobutanecarbonitrile~C=C1CC(C#N)C1	3-methylpyridine~CC1=CC=CN=C1~-18~144	dipropargylamine~C#CCNCC#C	1-cyclopentenecarbonitrile~N#CC1=CCCC1	2,4-hexadienenitrile~CC=CC=CC#N~146	5-hexynenitrile~C#CCCCC#N	2-cyclopentene-1-carbonitrile~N#CC1C=CCC1
C6H7N3	2-(dimethylaminomethylidene)propanedinitrile~CN(C)C=C(C#N)C#N~82
C6H7N3O	isoniazid~NNC(=O)C1=CC=NC=C1~171	6-aminonicotinamide~NC(=O)C1=CN=C(N)C=C1~200	pyridine-3-carbohydrazide~NNC(=O)C1=CC=CN=C1~162	2-nitrosomethylaminopyridine~CN(N=O)C1=CC=CC=N1~~108	4-nitrosomethylaminopyridine~CN(N=O)C1=CC=NC=C1	pyridine-2-carboxamide oxime~NC(N=O)=C1C=CC=CN1~116
C6H7NO	4-aminophenol~NC1=CC=C(O)C=C1~186~284	3-pyridinemethanol~OCC1=CC=CN=C1~-6~266	2-aminophenol~NC1=CC=CC=C1O~174~267	3-aminophenol~NC1=CC(O)=CC=C1~122	2-hydroxy-5-methylpyridine~CC1=CNC(=O)C=C1~182	2-hydroxy-6-methylpyridine~CC1=CC=CC(=O)N1~212~282	2-acetylpyrrole~CC(=O)C1=CC=CN1~90~220	4-pyridinemethanol~OCC1=CC=NC=C1~53~141	2-pyridinemethanol~OCC1=CC=CC=N1~73~112	2-hydroxy-4-methylpyridine~CC1=CC(=O)NC=C1~130	N-hydroxyaniline~ONC1=CC=CC=C1~79	2-hydroxy-3-methylpyridine~CC1=CC=CNC1=O~142~289	1-methyl-2-pyridone~CN1C=CC=CC1=O~31~253	1-methylpyrrole-2-carbaldehyde~CN1C=CC=C1C=O	3-acetylpyrrole~CC(=O)C1=CNC=C1~112	1-methyl-4(1H)-pyridinone~CN1C=CC(=O)C=C1	5-hydroxy-2-methylpyridine~CC1=NC=C(O)C=C1~166	3-hydroxy-2-methylpyridine~CC1=NC=CC=C1O~165	4-hydroxy-2-methylpyridine~CC1=CC(=O)C=CN1	4-methoxypyridine~COC1=CC=NC=C1~4~193	5-methyl-1H-pyrrole-2-carbaldehyde~CC1=CC=C(C=O)N1	3-methoxypyridine~COC1=CC=CN=C1~203	N-acetylpyrrole~CC(=O)N1C=CC=C1	2-methoxypyridine~COC1=CC=CC=N1~~142
C6H7NO2	6-hydroxy-4-methyl-2-pyridone~CC1=CC(O)=NC(O)=C1~194	ethyl 2-cyanoacrylate~C=C(C#N)C(=O)OCC~~55	N-ethylmaleimide~CCN1C(=O)C=CC1=O~46	1-methylpyrrole-2-carboxylic acid~CN1C=CC=C1C(=O)O~136~136	3-methoxypyridin-2-ol~COC1=CC=CNC1=O~115	2-cyanoethyl acrylate~C=CC(=O)OCCC#N~-17	methyl 1H-pyrrole-2-carboxylate~COC(=O)C1=CC=CN1	allyl cyanoacetate~C=CCOC(=O)CC#N	methyl pyrrole-1-carboxylate~COC(=O)N1C=CC=C1~~169	N-prop-2-enoylprop-2-enamide~C=CC(=O)NC(=O)C=C~178	1-methoxypyridin-2-one~CON1C=CC=CC1=O	3-acetamidofuran~CC(=O)NC1=COC=C1	1-methoxypyridin-4-one~CON1C=CC(=O)C=C1
C6H7NO2S	amino(2-thienyl)acetic acid~NC(C(=O)O)C1=CC=CS1~234	methyl 3-aminothiophene-2-carboxylate~COC(=O)C1=C(N)C=CS1~65~101
C6H7NO3	5-acetamido-2(5)-furanone~CC(=O)NC1C=CC(=O)O1~115	3,5-dimethylisoxazole-4-carboxylic acid~CC1=NOC(C)=C1C(=O)O~42	methyl 5-methylisoxazole-3-carboxylate~COC(=O)C1=NOC(C)=C1~90	methyl acetylcyanoacetate~COC(=O)C(C#N)C(C)=O
C6H7NOS	2-thiopheneacetamide~N=C(O)CC1=CC=CS1~146	2-propionylthiazole~CCC(=O)C1=NC=CS1	2-(acetamido)thiophene~CC(=O)NC1=CC=CS1~156	2-acetyl-3-aminothiophene~CC(=O)C1=C(N)C=CS1~86	2-(methylthio)-3-pyridinol~CSC1=NC=CC=C1O	3-hydroxy-6-methyl-1H-pyridine-2-thione~CC1=CC=C(O)C(=S)N1
C6H7NOS2	3-allylrhodanine~C=CCN1C(=O)CSC1=S~47	2-mercapto-4-methyl-5-thiazolyl methyl ketone~CC(=O)C1=C(C)NC(=S)S1
C6H7NS	2-aminothiophenol~NC1=CC=CC=C1S~26~234	4-aminothiophenol~NC1=CC=C(S)C=C1~46~143	2-(methylthio)pyridine~CSC1=CC=CC=N1	2-pyridinemethanethiol~SCC1=CC=CC=N1	N-methyl-2-pyridinethione~CN1C=CC=CC1=S~90	4-methyl-5-vinylthiazole~C=CC1=C(C)N=CS1~-15	3-aminothiophenol~NC1=CC(S)=CC=C1	3-(methylthio)pyridine~CSC1=CC=CN=C1	4-(methylthio)pyridine~CSC1=CC=NC=C1
C6H7P	phenylphosphine~PC1=CC=CC=C1~150~160
C6H8	1,3-cyclohexadiene~C1=CCCC=C1~-89~80	methylcyclopentadiene~CC1=CC=CC1~72	divinylethylene~C=CC=CC=C~-10~78	2,3,4-hexatriene~CC=C=C=CC	1,4-cyclohexadiene~C1=CCC=CC1~-49~90	2-methylcyclopenta-1,3-diene~CC1=CCC=C1~~74	3-methylenepent-1-yne~C#CC(=C)CC~~62	2-methyl-1-penten-3-yne~C=C(C)C#CC	cyclopropylidene cyclopropane~C1CC1=C1CC1	1-hexen-3-yne~C=CC#CCC~~85	ethynylcyclobutane~C#CC1CCC1	hexa-1,2,4-triene~C=C=CC=CC	5-methyl-1,3-cyclopentadiene~CC1C=CC=C1~146	3-methylenecyclopentene~C=C1C=CCC1	1,3-bis(methylene)cyclobutane~C=C1CC(=C)C1~~68	tectene~C1=CC2CCC12	1,2-dimethylidenecyclobutane~C=C1CCC1=C~~73	4-methyl-1,2,4-pentatriene~C=C=CC(=C)C	1-methyl-3-methylenecyclobutene~C=C1C=C(C)C1	3-methylpenta-1,2,4-triene~C=C=C(C)C=C	1,3,4-hexatriene~C=CC=C=CC~~114	3-methyl-3-vinyl-1-cyclopropene~C=CC1(C)C=C1	1,2,5-hexatriene~C=C=CCC=C	1-hexen-5-yne~C#CCCC=C~~70	spirohex-1-ene~C1=CC12CCC2	3-methylpent-3-en-1-yne~C#CC(C)=CC~~69	1-hexen-4-yne~C=CCC#CC
C6H8N2	p-phenylenediamine~NC1=CC=C(N)C=C1~140~267	5-amino-2-methylpyridine~CC1=NC=C(N)C=C1~96	m-phenylenediamine~NC1=CC=CC(N)=C1~66~282	o-phenylenediamine~NC1=CC=CC=C1N~103~257	2-picolylamine~NCC1=CC=CC=N1~81~203	2-amino-4-methylpyridine~CC1=CC(N)=NC=C1~100~230	3-(aminomethyl)pyridine~NCC1=CC=CN=C1~-21~226	phenylhydrazine~NNC1=CC=CC=C1~20~244	4-(aminomethyl)pyridine~NCC1=CC=NC=C1~-8~230	adiponitrile~N#CCCCCC#N~2~295	2-methylglutaronitrile~CC(C#N)CCC#N~-45~270	2-amino-3-picoline~CC1=CC=CN=C1N~34~223	2-amino-5-methylpyridine~CC1=CN=C(N)C=C1~77~227	2-amino-6-methylpyridine~CC1=NC(N)=CC=C1~41~208	2,5-dimethylpyrazine~CC1=CN=C(C)C=N1~15~152	4-amino-3-methylpyridine~CC1=C(N)C=CN=C1~108	2,6-dimethylpyrazine~CC1=CN=CC(C)=N1~48~156	3-amino-4-methylpyridine~CC1=C(N)C=NC=C1~104	2-ethylpyrazine~CCC1=NC=CN=C1~155	2-(methylamino)pyridine~CNC1=CC=CC=N1~15~202	2-methyl-N-vinylimidazole~C=CN1C=CN=C1C	N-methyl-4-pyridinamine~CNC1=CC=NC=C1~119	2,3-dimethylpyrazine~CC1=NC=CN=C1C~-12~161	2-ethylsuccinonitrile~CCC(C#N)CC#N~-41~264	1-allylimidazole~C=CCN1C=CN=C1	N-methylpyridin-3-amine~CNC1=CC=CN=C1	1-methylpyridin-2(1H)-imine~CN1C=CC=CC1=N	2,5-dimethylpyrimidine~CC1=CN=C(C)N=C1	4,6-dimethylpyrimidine~CC1=CC(C)=NC=N1~25~159	2,4-dimethylpyrimidine~CC1=NC(C)=NC=C1~~151
C6H8N2O	bis(2-cyanoethyl) ether~N#CCCOCCC#N~50	5-amino-2-methoxypyridine~COC1=NC=C(N)C=C1~30	2,4-dimethyl-6-hydroxypyrimidine~CC1=CC(=O)N=C(C)N1~192	2-hydroxy-4,6-dimethylpyrimidine~CC1=CC(C)=NC(=O)N1~197	2-methoxy-3-methylpyrazine~COC1=NC=CN=C1C	N-propanoylimidazole~CCC(=O)N1C=CN=C1~64	2-ethoxypyrazine~CCOC1=NC=CN=C1	2-methoxy-5-methylpyrazine~COC1=CN=C(C)C=N1	(methoxy)methylpyrazine~COCC1=NC=CN=C1	2,4-diaminophenol~NC1=CC(N)=C(O)C=C1~79	2-(pyrazin-2-yl)ethanol~OCCC1=NC=CN=C1	2-methoxy-6-methylpyrazine~COC1=CN=CC(C)=N1	4-pyridinamine,N-methyl-,1-oxide~CN=C1C=CN(O)C=C1	1-methoxypyridin-2-imine~CON1C=CC=CC1=N	5-cyano-5-methyl-2-pyrrolidone~CC1(C#N)CCC(=O)N1
C6H8N2O2	tetramethylene diisocyanate~O=C=NCCCCN=C=O~-42	5-ethyl-2,4(1h,3h)-pyrimidinedione~CCC1=C(O)N=C(O)N=C1~303	1,3-dimethyluracil~CN1C=CC(=O)N(C)C1=O~119	gaboxadol~O=C1NOC2=C1CCNC2	2-(methoxymethyl)-1H-imidazole-5-carbaldehyde~COCC1=NC=C(C=O)N1~104	5,6-dimethyluracil~CC1=C(C)C(=O)NC(=O)N1~295	ethyl 4-pyrazolecarboxylate~CCOC(=O)C1=CNN=C1~77	1-methylthymine~CC1=CN(C)C(=O)NC1=O~295	3-methylthymine~CC1=CNC(=O)N(C)C1=O~204	1-carbethoxyimidazole~CCOC(=O)N1C=CN=C1	2,4-dimethoxypyrimidine~COC1=NC(OC)=NC=C1~17	2-ethyl-4,6-dihydroxypyrimidine~CCC1=NC(O)=CC(=O)N1	4-methoxy-1-methyl-2-pyrimidinone~COC1=NC(=O)N(C)C=C1
C6H8N2OS	2-thiophen-3-ylacetohydrazide~NN=C(O)CC1=CSC=C1~84
C6H8N2S	3,3'-thiodipropionitrile~N#CCCSCCC#N~24	4,6-dimethyl-2-mercaptopyrimidine~CC1=CC(C)=NC(=S)N1~209	2-methyl-3-(methylthio)pyrazine~CSC1=NC=CN=C1C	pyrazineethanethiol~SCCC1=NC=CN=C1	((methylthio)methyl)pyrazine~CSCC1=NC=CN=C1	2-methylthio-6-methylpyrazine~CSC1=CN=CC(C)=N1	3,6-dimethylpyrazine-2-thiol~CC1=CN=C(C)C(=S)N1~180
C6H8N2S2	1,4-butane diisothiocyanate~S=C=NCCCCN=C=S
C6H8O	2-cyclohexen-1-one~O=C1C=CCCC1~-53~172	2,4-hexadienal~CC=CC=CC=O~-16~174	2-methylcyclopent-2-en-1-one~CC1=CCCC1=O~~159	3-methyl-2-cyclopenten-1-one~CC1=CC(=O)CC1~76~158	2,3-dimethylfuran~CC1=C(C)OC=C1~~94	2-ethylfuran~CCC1=CC=CO1~140	3-methyl-1-penten-4-yn-3-ol~C#CC(C)(O)C=C	1-cyclopentene-1-carbaldehyde~O=CC1=CCCC1~-32~146	3,6-epoxycyclohexene~C1=CC2CCC1O2	2,5-dimethylfuran~CC1=CC=C(C)O1~-63~96	2,4-dimethylfuran~CC1=COC(C)=C1~~94	3-methyl-2-penten-4-yn-1-ol~C#CC(C)=CCO~~65	hexa-3,5-dien-2-one~C=CC=CC(C)=O	1-hexyn-3-one~C#CC(=O)CCC	3-hexyn-2-one~CCC#CC(C)=O	5-hexyn-2-one~C#CCCC(C)=O~~149	5-methylcyclopent-2-en-1-one~CC1CC=CC1=O	3,4-dimethylfuran~CC1=COC=C1C	3-cyclohexen-1-one~O=C1CC=CCC1~~170	4-methylpent-1-yn-3-one~C#CC(=O)C(C)C	3-ethylfuran~CCC1=COC=C1~~92	1-ethoxybut-1-en-3-yne~C#CC=COCC	4-hexyne-3-one~CC#CC(=O)CC	4-methyl-4H-pyran~CC1C=COC=C1	1-ethoxybuta-1,2,3-triene~C=C=C=COCC
C6H8O2	sorbic acid~CC=CC=CC(=O)O~134	1-(2-furyl)ethanol~CC(O)C1=CC=CO1~258	hexenollactone~CC1CC=CC(=O)O1~~121	cyclotene~CC1=C(O)C(=O)CC1~105	3,4-dihydro-2H-pyran-2-carbaldehyde~O=CC1CCC=CO1~-130	2,5-dimethyl-3(2H)-furanone~CC1=CC(=O)C(C)O1	1,3-cyclohexanedione~O=C1CCCC(=O)C1~105	3-cyclopentene-1-carboxylic acid~O=C(O)C1CC=CC1	propargyl propionate~C#CCOC(=O)CC~~138	3,5-cyclohexadiene-1,2-diol~OC1C=CC=CC1O~60	2-methyl-1,3-cyclopentanedione~CC1C(=O)CCC1=O~213	ethyl 2-butynoate~CC#CC(=O)OCC~~163	1,2-cyclohexanedione~O=C1CCCCC1=O~40~194	3-methyl-1,2-cyclopentanedione~CC1CCC(=O)C1=O~104	1-cyclopentenecarboxylic acid~O=C(O)C1=CCCC1~119	2,3-epoxycyclohexanone~O=C1CCCC2OC12	3-hydroxy-2-methyl-cyclopent-2-enone~CC1=C(O)CCC1=O~214	5-methyl-2-furanmethanol~CC1=CC=C(CO)O1	dehydromevalonic lactone~CC1=CC(=O)OCC1	1,2:3,4-diepoxycyclohexane~C1CC2OC2C2OC12	2-hexen-4-olide~CCC1C=CC(=O)O1	3-methylenecyclobutanecarboxylic acid~C=C1CC(C(=O)O)C1	vinyl methacrylate~C=COC(=O)C(=C)C	allyl acrylate~C=CCOC(=O)C=C~~121	1,4-cyclohexanedione~O=C1CCC(=O)CC1~78~212	furfuryl methyl ether~COCC1=CC=CO1~97~132	5-ethyl-3H-furan-2-one~CCC1=CCC(=O)O1	3-hexene-2,5-dione~CC(=O)C=CC(C)=O~77	methyl pent-2-ynoate~CCC#CC(=O)OC	buta-1,3-dienyl acetate~C=CC=COC(C)=O~-44	5,5-dimethylfuran-2-one~CC1(C)C=CC(=O)O1	vinyl but-2-enoate~C=COC(=O)C=CC	3,4-dihydro-6-methyl-2H-pyran-2-one~CC1=CCCC(=O)O1	5-hexynoic acid~C#CCCCC(=O)O	2,3-bis(methylene)-1,4-dioxane~C=C1OCCOC1=C	2-hexynoic acid~CCCC#CC(=O)O~27	2-hydroxy-4-methyl-2-cyclopenten-1-one~CC1C=C(O)C(=O)C1	5-ethylideneoxolan-2-one~CC=C1CCC(=O)O1	2-furanethanol~OCCC1=CC=CO1~~92	6-hydroxyhexa-2,4-dienal~O=CC=CC=CCO	1-cyclopropylpropane-1,2-dione~CC(=O)C(=O)C1CC1	2-ethoxyfuran~CCOC1=CC=CO1
C6H8O2S	4-hydroxy-2,5-dimethylthiophen-3(2H)-one~CC1=C(O)C(=O)C(C)S1~78	2,5-dimethoxythiophene~COC1=CC=C(OC)S1
C6H8O3	ethyl (2e)-4-oxo-2-butenoate~CCOC(=O)C=CC=O~-9	2-acetylbutyrolactone~CC(=O)C1CCOC1=O~~142	furaneol~CC1=C(O)C(=O)C(C)O1~70	sotolone~CC1=C(O)C(=O)OC1C	2,3-epoxypropyl acrylate~C=CC(=O)OCC1CO1	2,5-furandimethanol~OCC1=CC=C(CO)O1~80	cyrene~O=C1CCC2COC1O2~~227	3-oxocyclopentanecarboxylic acid~O=C1CCC(C(=O)O)C1~65	3,4-epoxy-1,2,3,4-tetrahydrobenzene-1,2-diol~OC1C=CC2OC2C1O	2,2-dimethylsuccinic anhydride~CC1(C)CC(=O)OC1=O~~220	3,4-dihydro-3,4-dimethyl-2,5-furandione~CC1C(=O)OC(=O)C1C	dihydro-3-ethyl-2,5-furandione~CCC1CC(=O)OC1=O	3-methylglutaric anhydride~CC1CC(=O)OC(=O)C1~46~277	4,4-dimethyl-5-methylidene-1,3-dioxolan-2-one~C=C1OC(=O)OC1(C)C~28	4-ethanoyloxolan-2-one~CC(=O)C1COC(=O)C1~~142	1-(2-furyl)-1,2-ethanediol~OCC(O)C1=CC=CO1	2,5-dimethoxyfuran~COC1=CC=C(OC)O1
C6H8O3S	methyl 4-oxotetrahydrothiophene-3-carboxylate~COC(=O)C1CSCC1=O~38
C6H8O4	lactide~CC1OC(=O)C(C)OC1=O~129	dimethyl maleate~COC(=O)C=CC(=O)OC~-19~202	2-carboxyethyl acrylate~C=CC(=O)OCCC(=O)O	2,2-dimethyl-1,3-dioxane-4,6-dione~CC1(C)OC(=O)CC(=O)O1~94	monoethyl fumarate~CCOC(=O)C=CC(=O)O~70	1,2-cyclobutanedicarboxylic acid~O=C(O)C1CCC1C(=O)O	1,1-cyclobutanedicarboxylic acid~O=C(O)C1(C(=O)O)CCC1~158	cyclobutane-1,3-dicarboxylic acid~O=C(O)C1CC(C(=O)O)C1	allylmalonic acid~C=CCC(C(=O)O)C(=O)O~105	methyl 2,4-dioxopentanoate~COC(=O)C(=O)CC(C)=O~62	3-methylpent-2-enedioic acid~CC(=CC(=O)O)CC(=O)O~115	hex-3-enedioic acid~O=C(O)CC=CCC(=O)O~197	5-oxo-3-2,3,4-trihydrofuryl acetate~CC(=O)OC1COC(=O)C1
C6H8O6	Ascorbic acid (vitamin C)~O=C1OC(C(O)CO)C(O)=C1O~191
C6H8O7	Citric acid~O=C(O)CC(O)(CC(=O)O)C(=O)O~153
C6H8OS	2-thiopheneethanol~OCCC1=CC=CS1	furfuryl methyl sulfide~CSCC1=CC=CO1	3-thiopheneethanol~OCCC1=CSC=C1	1-(thiophen-2-yl)ethan-1-ol~CC(O)C1=CC=CS1	2,5-dimethyl-3-furanthiol~CC1=CC(S)=C(C)O1	methyl 5-methylfuryl sulfide~CSC1=CC=C(C)O1	(5-methyl-2-furyl)methanethiol~CC1=CC=C(CS)O1	2,5-dimethylthiophen-3-one~CC1=CC(=O)C(C)S1	2,5-dihydro-3,4-dimethylthiophen-2-one~CC1=C(C)C(=O)SC1~38	2,4-dimethylthiophen-3-ol~CC1=CSC(C)=C1O	3,3-dimethylthiophen-2-one~CC1(C)C=CSC1=O	2,4-dimethyl-2H-thiophen-5-one~CC1=CC(C)SC1=O	2-methoxy-3-methyl-thiophene~COC1=C(C)C=CS1	2,3-dimethyl-2H-thiophen-5-one~CC1=CC(=O)SC1C	2-ethyl-2H-thiophen-5-one~CCC1C=CC(=O)S1	2-methoxy-5-methylthiophene~COC1=CC=C(C)S1
C6H8OS2	furfuryl methyl disulfide~CSSCC1=CC=CO1	methyl 2-methyl-3-furyl disulfide~CSSC1=C(C)OC=C1
C6H8P2	1,2-phenylenebisphosphine~PC1=CC=CC=C1P	p-diphosphinobenzene~PC1=CC=C(P)C=C1
C6H8S	2,5-dimethylthiophene~CC1=CC=C(C)S1~-63~139	2-ethylthiophene~CCC1=CC=CS1~~136	3,4-dimethylthiophene~CC1=CSC=C1C~~145	2,4-dimethylthiophene~CC1=CSC(C)=C1~~137	3-ethylthiophene~CCC1=CSC=C1~-89~136	4-thia-1-hepten-6-yne~C#CCSCC=C	2,3-dimethylthiophene~CC1=C(C)SC=C1~-49~141	1-ethylthio-3-buten-1-yne~C=CC#CSCC
C6H8S2	3-vinyl-4H-1,2-dithiin~C=CC1CC=CSS1	2-(1-mercaptoethyl)thiophene~CC(S)C1=CC=CS1	3-vinyl-1,2-dithiacyclohex-4-ene~C=CC1C=CCSS1	2,5-dimethylthiophene-3-thiol~CC1=CC(S)=C(C)S1
C6H8S4	2-(1,3-dithiolan-2-ylidene)-1,3-dithiolane~C1CSC(=C2SCCS2)S1
C6H8Si	diethynyl(dimethyl)silane~C#C[Si](C)(C)C#C
C6H9N	2,5-dimethylpyrrole~CC1=CC=C(C)N1~8~167	cyclopentanecarbonitrile~N#CC1CCCC1~-76~169	2,3-dimethyl-1H-pyrrole~CC1=C(C)NC=C1~84	2,4-dimethylpyrrole~CC1=CNC(C)=C1~175	2-ethylpyrrole~CCC1=CC=CN1~~164	1-ethylpyrrole~CCN1C=CC=C1~~130	5-hexenenitrile~C=CCCCC#N	3-ethyl-1H-pyrrole~CCC1=CNC=C1	1-methyl-4H-pyridine~CN1C=CCC=C1	7-azanorbornene~C1=CC2CCC1N2	N,N-dimethylbut-1-en-3-yn-1-amine~C#CC=CN(C)C	1,2-dimethylpyrrole~CC1=CC=CN1C
C6H9N2P	bis(2-cyanoethyl)phosphine~N#CCCPCCC#N
C6H9N3	3,3'-iminodipropionitrile~N#CCCNCCC#N~-6	4-amino-2,6-dimethylpyrimidine~CC1=CC(N)=NC(C)=N1~183	2-amino-4,6-dimethylpyrimidine~CC1=CC(C)=NC(N)=N1~154	3-cyclopropyl-1H-pyrazol-5-amine~NC1=NNC(C2CC2)=C1	1,2,4-triaminobenzene~NC1=CC(N)=C(N)C=C1~97~340	2-(dimethylamino)pyrimidine~CN(C)C1=NC=CC=N1	benzene-1,2,3-triamine~NC1=CC=CC(N)=C1N~103~336	2-(1-methylhydrazino)pyridine~CN(N)C1=CC=CC=N1	benzene-1,3,5-triamine~NC1=CC(N)=CC(N)=C1~84	6-methylpyridine-2,3-diamine~CC1=NC(N)=C(N)C=C1	4,5,6,7-tetrahydro-1H-benzotriazole~C1CCC2=NNN=C2C1~74	6-methylpyridine-2,5-diamine~CC1=C(N)C=CC(N)=N1	4,5,6-trimethyl-1,2,3-triazine~CC1=NN=NC(C)=C1C	3,5,6-trimethyl-1,2,4-triazine~CC1=NC(C)=C(C)N=N1	4,5-dimethylpyrimidin-2-amine~CC1=C(C)N=C(N)N=C1	3-methylpyridine-2,5-diamine~CC1=C(N)N=CC(N)=C1	4-methylpyridine-2,5-diamine~CC1=C(N)C=NC(N)=C1
C6H9N3O	2-amino-5,6-dimethylpyrimidin-4-ol~CC1=C(C)C(=O)N=C(N)N1~330	1-methyl-4-(methylamino)pyrimidin-2-one~CNC1=NC(=O)N(C)C=C1	2-amino-4-methoxy-6-methylpyrimidine~COC1=NC(N)=NC(C)=C1~161	3,5-dimethyl-1H-pyrazole-1-carboxamide~CC1=CC(C)=NN1C(N)=O~108	6-ethoxypyridazin-3-amine~CCOC1=NN=C(N)C=C1~164	4-amino-1,5-dimethylpyrimidin-2-one~CC1=CN(C)C(=O)N=C1N	4-amino-1,6-dimethyl-2-hydroxypyrimidine~CC1=CC(N)=NC(=O)N1C~341
C6H9NO	N-vinyl-2-pyrrolidone~C=CN1CCCC1=O~14	3-amino-2-cyclohexen-1-one~NC1=CC(=O)CCC1~128	3,4,5-trimethylisoxazole~CC1=NOC(C)=C1C~3	3-allyloxypropionitrile~C=CCOCCC#N	1-(furan-2-yl)-N-methyl-methanamine~CNCC1=CC=CO1~~149	5-methylfurfurylamine~CC1=CC=C(CN)O1	2-acetyl-1-pyrroline~CC(=O)C1=NCCC1	5-oxohexanenitrile~CC(=O)CCCC#N	2,4,5-trimethyloxazole~CC1=NC(C)=C(C)O1~~134	2-isopropenyl-2-oxazoline~C=C(C)C1=NCCO1	5-ethyl-4-methyloxazole~CCC1=C(C)N=CO1
C6H9NO2	2-amino-1-(2-furanyl)ethanol~NCC(O)C1=CC=CO1~87	guvacine~O=C(O)C1=CCCNC1~295	N-ethylsuccinimide~CCN1C(=O)CCC1=O~26~236	4-aminocyclopent-2-enecarboxylic acid~NC1C=CC(C(=O)O)C1	N-acetyl-2-pyrrolidone~CC(=O)N1CCCC1=O	propyl cyanoacetate~CCCOC(=O)CC#N~~216	ethyl 2-cyanopropionate~CCOC(=O)C(C)C#N	carbavine~C#CC(C)(C)OC(N)=O	3-methoxy-2-(methoxymethyl)prop-2-enenitrile~COC=C(C#N)COC
C6H9NO2S	citiolone~CC(=O)NC1CCSC1=O~112	ethyl 2-isothiocyanatopropanoate~CCOC(=O)C(C)N=C=S	ethyl 3-isothiocyanatopropionate~CCOC(=O)CCN=C=S	propyl 2-thiocyanatoethanoate~CCCOC(=O)CSC#N
C6H9NO3	trimethadione~CN1C(=O)OC(C)(C)C1=O~46	methyl l-pyroglutamate~COC(=O)C1CCC(=O)N1	methyl 2-acetamidoacrylate~C=C(NC(C)=O)C(=O)OC~76	N-(2-hydroxyethyl)succinimide~O=C1CCC(=O)N1CCO~60	ethyl 3-isocyanatopropanoate~CCOC(=O)CCN=C=O	N-ethylmaleamic acid~CCNC(=O)C=CC(=O)O~123	N,N,N-triacetylamine~CC(=O)N(C(C)=O)C(C)=O~79	2-methoxyethyl cyanoacetate~COCCOC(=O)CC#N	2-acetamidobut-2-enoic acid~CC=C(NC(C)=O)C(=O)O	5-ethyl-5-methyl-1,3-oxazolidine-2,4-dione~CCC1(C)OC(=O)NC1=O
C6H9NOS	4-methyl-5-thiazoleethanol~CC1=C(CCO)SC=N1~~135	3,4,5-trimethyl-1,3-oxazole-2-thione~CC1=C(C)N(C)C(=S)O1
C6H9NOS2	3-propylrhodanine~CCCN1C(=O)CSC1=S
C6H9NS	thiophene-2-ethylamine~NCCC1=CC=CS1~202	2,4,5-trimethylthiazole~CC1=NC(C)=C(C)S1~214	5-ethyl-2-methyl-1,3-thiazole~CCC1=CN=C(C)S1	2-ethyl-4-methylthiazole~CCC1=NC(C)=CS1~~162	5-ethyl-4-methylthiazole~CCC1=C(C)N=CS1~~170	2-propylthiazole~CCCC1=NC=CS1	cyclopentyl isothiocyanate~S=C=NC1CCCC1	2-methyl-4-ethylthiazole~CCC1=CSC(C)=N1	4-ethyl-5-methylthiazole~CCC1=C(C)SC=N1	2-ethyl-5-methylthiazole~CCC1=NC=C(C)S1	5-propyl-1,3-thiazole~CCCC1=CN=CS1
C6H9NS2	2-(allylthio)-2-thiazoline~C=CCSC1=NCCS1	3,4,5-trimethyl-1,3-thiazole-2-thione~CC1=C(C)N(C)C(=S)S1
C6H9NSi	3-trimethylsilylprop-2-ynenitrile~C[Si](C)(C)C#CC#N
C6H9O3P	2,8,9-trioxa-1-phosphadamantane~C1C2CC3CC1OP(O2)O3
C6H9P	trivinylphosphine~C=CP(C=C)C=C~~119
C6N2	hexadiynedinitrile~N#CC#CC#CC#N
C6N4	tetracyanoethylene~N#CC(C#N)=C(C#N)C#N~199~223
C7Cl2FH5	(dichlorofluoromethyl)benzene~FC(Cl)(Cl)C1=CC=CC=C1~-27~179	2-chloro-6-fluorobenzyl chloride~FC1=C(CCl)C(Cl)=CC=C1~42	2-chloro-4-fluorobenzyl chloride~FC1=CC(Cl)=C(CCl)C=C1	2-fluorobenzal chloride~FC1=CC=CC=C1C(Cl)Cl	3-fluorobenzal chloride~FC1=CC(C(Cl)Cl)=CC=C1~~196	4-fluorobenzal chloride~FC1=CC=C(C(Cl)Cl)C=C1
C7Cl2H10	2,2-dichloronorbornane~ClC1(Cl)CC2CCC1C2	1,4-dichloronorbornane~ClC12CCC(Cl)(CC1)C2
C7Cl2H14	1,7-dichloroheptane~ClCCCCCCCCl	1,1-dichloro-3,3-dimethylpentane~CCC(C)(C)CC(Cl)Cl~51~176	1,2-dichloro-4,4-dimethylpentane~CC(C)(C)CC(Cl)CCl~~174	1,5-dichloro-3,3-dimethylpentane~CC(C)(CCCl)CCCl	2,4-dichloro-2,4-dimethylpentane~CC(C)(Cl)CC(C)(C)Cl	2,2-dichloroheptane~CCCCCC(C)(Cl)Cl	1,1-dichloroheptane~CCCCCCC(Cl)Cl~~195	4,4-dichloroheptane~CCCC(Cl)(Cl)CCC
C7Cl2H14Si	methylcyclohexyldichlorosilane~C[Si](Cl)(Cl)C1CCCCC1
C7Cl2H16Si	dichloro-hexyl-methylsilane~CCCCCC[Si](C)(Cl)Cl~~205	tert-butyl(dichloromethyl)dimethylsilane~CC(C)(C)[Si](C)(C)C(Cl)Cl
C7Cl2H3N	2,6-dichlorobenzonitrile~N#CC1=C(Cl)C=CC=C1Cl~144~270	2,3-dichlorobenzonitrile~N#CC1=CC=CC(Cl)=C1Cl	3,4-dichlorobenzonitrile~N#CC1=CC(Cl)=C(Cl)C=C1~72	3,5-dichlorobenzonitrile~N#CC1=CC(Cl)=CC(Cl)=C1~64	2,5-dichlorobenzonitrile~N#CC1=C(Cl)C=CC(Cl)=C1~129	2,4-dichlorobenzonitrile~N#CC1=C(Cl)C=C(Cl)C=C1~61
C7Cl2H4O	2,3-dichlorobenzaldehyde~O=CC1=CC=CC(Cl)=C1Cl~66	3-chlorobenzoyl chloride~O=C(Cl)C1=CC=CC(Cl)=C1~48~225	2,4-dichlorobenzaldehyde~O=CC1=C(Cl)C=C(Cl)C=C1~74~233	4-chlorobenzoyl chloride~O=C(Cl)C1=CC=C(Cl)C=C1~16~222	2-chlorobenzoyl chloride~O=C(Cl)C1=CC=CC=C1Cl~-4~241	2,6-dichlorobenzaldehyde~O=CC1=C(Cl)C=CC=C1Cl~69	3,5-dichlorobenzaldehyde~O=CC1=CC(Cl)=CC(Cl)=C1~65~240	2,5-dichlorobenzaldehyde~O=CC1=C(Cl)C=CC(Cl)=C1~58~232	3,4-dichlorobenzaldehyde~O=CC1=CC(Cl)=C(Cl)C=C1~44~248
C7Cl2H5N	phenyl isocyanide dichloride~ClC(Cl)=NC1=CC=CC=C1~20~210
C7Cl2H6	benzal chloride~ClC(Cl)C1=CC=CC=C1~-17~205	2-chlorobenzyl chloride~ClCC1=CC=CC=C1Cl~-17~217	4-chlorobenzyl chloride~ClCC1=CC=C(Cl)C=C1~31~223	3-chlorobenzyl chloride~ClCC1=CC=CC(Cl)=C1~33~216	2,6-dichlorotoluene~CC1=C(Cl)C=CC=C1Cl~26~194	2,5-dichlorotoluene~CC1=C(Cl)C=CC(Cl)=C1~2~200	2,4-dichlorotoluene~CC1=C(Cl)C=C(Cl)C=C1~-14~200	3,5-dichlorotoluene~CC1=CC(Cl)=CC(Cl)=C1~26~202	2,3-dichlorotoluene~CC1=C(Cl)C(Cl)=CC=C1~6~208	3,4-dichlorotoluene~CC1=CC(Cl)=C(Cl)C=C1~-15~208
C7Cl2H6O	2,6-dichlorobenzyl alcohol~OCC1=C(Cl)C=CC=C1Cl~98	2,4-dichloroanisole~COC1=C(Cl)C=C(Cl)C=C1~28~232	3,5-dichlorobenzyl alcohol~OCC1=CC(Cl)=CC(Cl)=C1~80	3,4-dichlorobenzyl alcohol~OCC1=CC(Cl)=C(Cl)C=C1~36~150	2,4-dichlorobenzyl alcohol~OCC1=C(Cl)C=C(Cl)C=C1~60	2,6-dichloro-4-methylphenol~CC1=CC(Cl)=C(O)C(Cl)=C1~39~231	2,4-dichloro-6-methylphenol~CC1=C(O)C(Cl)=CC(Cl)=C1~55	2,5-dichlorobenzyl alcohol~OCC1=C(Cl)C=CC(Cl)=C1~80	2,5-dichloroanisole~COC1=C(Cl)C=CC(Cl)=C1~24	2,3-dichloroanisole~COC1=CC=CC(Cl)=C1Cl~31	2,6-dichloroanisole~COC1=C(Cl)C=CC=C1Cl~10~106	3,5-dichloroanisole~COC1=CC(Cl)=CC(Cl)=C1~41	2,4-dichloro-5-methylphenol~CC1=CC(O)=C(Cl)C=C1Cl~73~234	7,7-dichlorobicyclo(3,2,0)hept-2-en-6-one~O=C1C2CC=CC2C1(Cl)Cl	3,4-dichloroanisole~COC1=CC(Cl)=C(Cl)C=C1~206	alpha,4-dichloroanisole~ClCOC1=CC=C(Cl)C=C1~29	2,4-dichloro-3-methylphenol~CC1=C(Cl)C=CC(O)=C1Cl~58~236	dichlorobenzyl alcohol~OC(Cl)(Cl)C1=CC=CC=C1	2,6-dichloro-3-methylphenol~CC1=C(Cl)C(O)=C(Cl)C=C1~28~237
C7Cl2H6S	chloromethyl 4-chlorophenyl sulfide~ClCSC1=CC=C(Cl)C=C1~22	2,4-dichlorobenzyl mercaptan~SCC1=C(Cl)C=C(Cl)C=C1	3,4-dichlorobenzyl mercaptan~SCC1=CC(Cl)=C(Cl)C=C1
C7Cl2H7N	2,6-dichloro-3-methylaniline~CC1=C(Cl)C(N)=C(Cl)C=C1~38	2,4-dichlorobenzylamine~NCC1=C(Cl)C=C(Cl)C=C1~310	3,5-dichlorobenzylamine~NCC1=CC(Cl)=CC(Cl)=C1	3,4-dichlorobenzylamine~NCC1=CC(Cl)=C(Cl)C=C1~332	2,4-dichloro-3-methylaniline~CC1=C(Cl)C=CC(N)=C1Cl	2,5-dichlorobenzylamine~NCC1=C(Cl)C=CC(Cl)=C1
C7Cl2H7P	4-methylphenylphosphonous dichloride~CC1=CC=C(P(Cl)Cl)C=C1~24
C7Cl2H8	5,5-dichloronorbornene~ClC1(Cl)CC2C=CC1C2
C7Cl2H8Si	dichloro(methyl)phenylsilane~C[Si](Cl)(Cl)C1=CC=CC=C1~-53~206
C7Cl3H5	benzotrichloride~ClC(Cl)(Cl)C1=CC=CC=C1~-17~221	2,4-dichlorobenzyl chloride~ClCC1=C(Cl)C=C(Cl)C=C1~-3~248	2,6-dichlorobenzyl chloride~ClCC1=C(Cl)C=CC=C1Cl~40~135	p-chlorobenzalchloride~ClC1=CC=C(C(Cl)Cl)C=C1	2,3-dichlorobenzyl chloride~ClCC1=CC=CC(Cl)=C1Cl	3,4-dichlorobenzyl chloride~ClCC1=CC(Cl)=C(Cl)C=C1~38~241	2,3,6-trichlorotoluene~CC1=C(Cl)C=CC(Cl)=C1Cl~44	chloro(dichloromethyl)benzene~ClC1=CC=CC=C1C(Cl)Cl~~228	3,5-dichlorobenzyl chloride~ClCC1=CC(Cl)=CC(Cl)=C1	2,4,5-trichlorotoluene~CC1=CC(Cl)=C(Cl)C=C1Cl~82~229	1-chloro-3-(dichloromethyl)benzene~ClC1=CC(C(Cl)Cl)=CC=C1	2,3,4-trichlorotoluene~CC1=C(Cl)C(Cl)=C(Cl)C=C1~44~244	3,4,5-trichlorotoluene~CC1=CC(Cl)=C(Cl)C(Cl)=C1	1,2,5-trichloro-3-methylbenzene~CC1=C(Cl)C(Cl)=CC(Cl)=C1
C7ClF2H5	2,6-difluorobenzyl chloride~FC1=CC=CC(F)=C1CCl~34
C7ClFH14	1-chloro-7-fluoroheptane~FCCCCCCCCl
C7ClFH3N	5-chloro-2-fluorobenzonitrile~N#CC1=C(F)C=CC(Cl)=C1~68	2-chloro-5-fluorobenzonitrile~N#CC1=C(Cl)C=CC(F)=C1~84	2-chloro-4-fluorobenzonitrile~N#CC1=C(Cl)C=C(F)C=C1~64	2-chloro-6-fluorobenzonitrile~N#CC1=C(F)C=CC=C1Cl~58	4-chloro-2-fluorobenzonitrile~N#CC1=C(F)C=C(Cl)C=C1~58	3-chloro-4-fluorobenzonitrile~N#CC1=CC(Cl)=C(F)C=C1~70	3-chloro-2-fluorobenzonitrile~N#CC1=CC=CC(Cl)=C1F~42
C7ClFH4O	4-fluorobenzoyl chloride~O=C(Cl)C1=CC=C(F)C=C1~9~192	2-chloro-6-fluorobenzaldehyde~O=CC1=C(F)C=CC=C1Cl~38~104	2-fluorobenzoyl chloride~O=C(Cl)C1=CC=CC=C1F~2~204	3-fluorobenzoyl chloride~O=C(Cl)C1=CC=CC(F)=C1~-30~189	4-chloro-2-fluorobenzaldehyde~O=CC1=C(F)C=C(Cl)C=C1~59	4-chloro-3-fluorobenzaldehyde~O=CC1=CC(F)=C(Cl)C=C1~45	3-chloro-4-fluorobenzaldehyde~O=CC1=CC(Cl)=C(F)C=C1~84	2-chloro-4-fluorobenzaldehyde~O=CC1=C(Cl)C=C(F)C=C1~62	3-chloro-2-fluorobenzaldehyde~O=CC1=CC=CC(Cl)=C1F
C7ClFH6	4-fluorobenzyl chloride~FC1=CC=C(CCl)C=C1~45~82	3-fluorobenzyl chloride~FC1=CC(CCl)=CC=C1~35~68	2-fluorobenzyl chloride~FC1=CC=CC=C1CCl~37~172	2-chloro-4-fluorotoluene~CC1=C(Cl)C=C(F)C=C1~~152	2-chloro-6-fluorotoluene~CC1=C(F)C=CC=C1Cl~~154	2-chloro-5-fluorotoluene~CC1=C(Cl)C=CC(F)=C1	4-chloro-2-fluorotoluene~CC1=C(F)C=C(Cl)C=C1~~158	3-chloro-2-fluorotoluene~CC1=C(F)C(Cl)=CC=C1	5-chloro-2-fluorotoluene~CC1=C(F)C=CC(Cl)=C1~~165	3-chloro-4-fluorotoluene~CC1=CC(Cl)=C(F)C=C1
C7ClFH6O	2-chloro-5-fluorobenzenemethanol~OCC1=C(Cl)C=CC(F)=C1~70	2-chloro-6-fluorobenzyl alcohol~OCC1=C(F)C=CC=C1Cl~43	2-chloro-6-fluoro-3-methylphenol~CC1=C(Cl)C(O)=C(F)C=C1~49	4-chloro-2-fluoroanisole~COC1=C(F)C=C(Cl)C=C1	2-chloro-4-fluorobenzyl alcohol~OCC1=C(Cl)C=C(F)C=C1~45	2-chloro-5-fluoroanisole~COC1=C(Cl)C=CC(F)=C1	4-chloro-3-fluoroanisole~COC1=CC(F)=C(Cl)C=C1
C7ClFH6S	(2-chloro-6-fluorophenyl)methanethiol~FC1=C(CS)C(Cl)=CC=C1
C7ClFH7N	2-chloro-6-fluorobenzylamine~NCC1=C(F)C=CC=C1Cl	3-chloro-4-fluorobenzylamine~NCC1=CC(Cl)=C(F)C=C1	2-chloro-4-fluorobenzylamine~NCC1=C(Cl)C=C(F)C=C1	2-chloro-4-fluoro-5-methylaniline~CC1=CC(N)=C(Cl)C=C1F
C7ClH11	exo-2-chloronorborane~ClC1CC2CCC1C2~-5~162	1-chloronorbornane~ClC12CCC(CC1)C2	7-chloro-3-heptyne~CCC#CCCCCl	1-chloro-4,4-dimethyl-2,3-pentadiene~CC(C)(C)C=C=CCl
C7ClH11O	2-chloro-2-methylcyclohexanone~CC1(Cl)CCCCC1=O	2-chlorocycloheptanone~O=C1CCCCCC1Cl
C7ClH11O2	butyl 2-chloroacrylate~C=C(Cl)C(=O)OCCCC	tert-butyl 2-chloroacrylate~C=C(Cl)C(=O)OC(C)(C)C	cyclohexyl chloroformate~O=C(Cl)OC1CCCCC1
C7ClH11Si	cyclopentadienyl dimethyl chlorosilane~C[Si](C)(Cl)C1=CC=CC1
C7ClH12N	3-chloroquinuclidine~ClC1CN2CCC1CC2
C7ClH12NO	1-chloro-6-isocyanatohexane~O=C=NCCCCCCCl
C7ClH13	1-chloro-4-methylcyclohexane~CC1CCC(Cl)CC1	chlorocycloheptane~ClC1CCCCCC1	2-chloro-1-heptene~C=C(Cl)CCCCC	1-chloro-1-methylcyclohexane~CC1(Cl)CCCCC1~~150
C7ClH13O	heptanoyl chloride~CCCCCCC(=O)Cl~-84~125	2,2-dimethylvaleroyl chloride~CCCC(C)(C)C(=O)Cl	1-chloro-2-heptanone~CCCCCC(=O)CCl	2-(2-chloroethoxy)-3-methyl-1-butene~C=C(OCCCl)C(C)C
C7ClH13O2	5-chloropentyl acetate~CC(=O)OCCCCCCl	hexyl chloroformate~CCCCCCOC(=O)Cl	2-(3-chloropropyl)-2-methyl-1,3-dioxolane~CC1(CCCCl)OCCO1	7-chloroheptanoic acid~O=C(O)CCCCCCCl	3-methylbutyl chloroacetate~CC(C)CCOC(=O)CCl	butyl 2-chloropropanoate~CCCCOC(=O)C(C)Cl~~184	isobutyl 2-chloropropanoate~CC(C)COC(=O)C(C)Cl	ethyl 4-chloropentanoate~CCOC(=O)CCC(C)Cl	butyl 3-chloropropanoate~CCCCOC(=O)CCCl	pentyl 2-chloroacetate~CCCCCOC(=O)CCl	2-methylpropyl 3-chloropropanoate~CC(C)COC(=O)CCCl~~191	sec-butyl 2-chloropropanoate~CCC(C)OC(=O)C(C)Cl	ethyl-omega-chloro valerate~CCOC(=O)CCCCCl	propyl 2-chlorobutanoate~CCCOC(=O)C(Cl)CC~~183	propyl 3-chlorobutanoate~CCCOC(=O)CC(C)Cl	pentan-2-yl 2-chloroacetate~CCCC(C)OC(=O)CCl	2-chloroethyl pentanoate~CCCCC(=O)OCCCl	chloromethyl hexanoate~CCCCCC(=O)OCCl
C7ClH14N	2-(chloromethyl)-1-methylpiperidine~CN1CCCCC1CCl
C7ClH14NO	N,N-diethyl-2-chloropropionamide~CCN(CC)C(=O)C(C)Cl	N,N-diisopropylcarbamoyl chloride~CC(C)N(C(=O)Cl)C(C)C~60
C7ClH15	1-chloroheptane~CCCCCCCCl~-69~159	2-chloro-2,3,3-trimethylbutane~CC(C)(C)C(C)(C)Cl~136	1-chloro-5-methylhexane~CC(C)CCCCCl	2-chloroheptane~CCCCCC(C)Cl~~140	3-chloro-3-methylhexane~CCCC(C)(Cl)CC	4-chloroheptane~CCCC(Cl)CCC~~156	3-chloroheptane~CCCCC(Cl)CC~~156	2-chloro-2-methylhexane~CCCCC(C)(C)Cl	2-chloro-2,4-dimethylpentane~CC(C)CC(C)(C)Cl	2-chloro-2,3-dimethylpentane~CCC(C)C(C)(C)Cl~~141	3-chloro-2,3-dimethylpentane~CCC(C)(Cl)C(C)C	3-chloro-3-ethylpentane~CCC(Cl)(CC)CC
C7ClH15O	1-chloroheptan-2-ol~CCCCCC(O)CCl	7-chloro-1-heptanol~OCCCCCCCCl~11~120
C7ClH15O2	3-chloro-1,1-diethoxypropane~CCOC(CCCl)OCC	butyl-chlorhydrinether~CCCCOCC(O)CCl	1-chloro-4,4-dimethoxypentane~COC(C)(CCCCl)OC
C7ClH15Si	2-(chloromethyl)allyl-trimethylsilane~C=C(CCl)C[Si](C)(C)C
C7ClH17Si	chlorodiethylisopropylsilane~CC[Si](Cl)(CC)C(C)C
C7ClH19Si2	bis(trimethylsilyl)chloromethane~C[Si](C)(C)C(Cl)[Si](C)(C)C	chloromethyl pentamethyl disilmethylene~C[Si](C)(C)C[Si](C)(C)CCl
C7ClH4N	2-chlorobenzonitrile~N#CC1=CC=CC=C1Cl~44~235	4-chlorobenzonitrile~N#CC1=CC=C(Cl)C=C1~92~223	3-chlorobenzonitrile~N#CC1=CC=CC(Cl)=C1~41
C7ClH4NO	4-chlorophenyl isocyanate~O=C=NC1=CC=C(Cl)C=C1~31	2-chlorophenyl isocyanate~O=C=NC1=CC=CC=C1Cl~30~201	3-chlorophenyl isocyanate~O=C=NC1=CC=CC(Cl)=C1~-4~114	2-chlorobenzoxazole~ClC1=NC2=CC=CC=C2O1~7~202	5-chlorobenzoxazole~ClC1=CC=C2OC=NC2=C1~40~202
C7ClH4NS	3-chloro-1,2-benzisothiazole~ClC1=NSC2=CC=CC=C21~40	4-chlorophenyl isothiocyanate~S=C=NC1=CC=C(Cl)C=C1~46~250	3-chlorophenyl isothiocyanate~S=C=NC1=CC=CC(Cl)=C1~~250	2-chlorophenyl isothiocyanate~S=C=NC1=CC=CC=C1Cl	2-chlorobenzothiazole~ClC1=NC2=CC=CC=C2S1~24~248
C7ClH5N2	4-amino-2-chlorobenzonitrile~N#CC1=C(Cl)C=C(N)C=C1~118	2-amino-3-chlorobenzonitrile~N#CC1=CC=CC(Cl)=C1N~95	2-amino-6-chlorobenzonitrile~N#CC1=C(N)C=CC=C1Cl~136	2-amino-5-chlorobenzonitrile~N#CC1=C(N)C=CC(Cl)=C1~97~134	2-chlorobenzimidazole~ClC1=NC2=CC=CC=C2N1~214	2-amino-4-chlorobenzonitrile~N#CC1=C(N)C=C(Cl)C=C1~161	4-amino-3-chlorobenzonitrile~N#CC1=CC(Cl)=C(N)C=C1~101	2-chloro-6-methylnicotinonitrile~CC1=NC(Cl)=C(C#N)C=C1~116	5-amino-2-chlorobenzonitrile~N#CC1=C(Cl)C=CC(N)=C1	3-chloro-1H-indazole~ClC1=C2C=CC=CC2=NN1~149
C7ClH5O	2-chlorobenzaldehyde~O=CC1=CC=CC=C1Cl~12~212	4-chlorobenzaldehyde~O=CC1=CC=C(Cl)C=C1~47~214	3-chlorobenzaldehyde~O=CC1=CC=CC(Cl)=C1~18~214	benzoyl chloride~O=C(Cl)C1=CC=CC=C1~0~201
C7ClH5O2	3-chlorobenzoic acid~O=C(O)C1=CC=CC(Cl)=C1~154~283	4-chlorobenzoic acid~O=C(O)C1=CC=C(Cl)C=C1~240~275	2-chlorobenzoic acid~O=C(O)C1=CC=CC=C1Cl~140~274	phenyl chloroformate~O=C(Cl)OC1=CC=CC=C1~38~185	5-chloro-1,3-benzodioxole~ClC1=CC2=C(C=C1)OCO2~~67	5-chlorosalicylaldehyde~O=CC1=C(O)C=CC(Cl)=C1~100	2-chloro-5-methyl-1,4-benzoquinone~CC1=CC(=O)C(Cl)=CC1=O~104	salicyloyl chloride~O=C(Cl)C1=CC=CC=C1O~19~59	4-chloro-2-hydroxybenzaldehyde~O=CC1=C(O)C=C(Cl)C=C1	3-chloro-4-hydroxybenzaldehyde~O=CC1=CC(Cl)=C(O)C=C1~139	2-chloro-4-hydroxybenzaldehyde~O=CC1=C(Cl)C=C(O)C=C1~144	3-chloro-2-hydroxybenzaldehyde~O=CC1=CC=CC(Cl)=C1O
C7ClH5OS	o-phenyl chlorothioformate~S=C(Cl)OC1=CC=CC=C1~51	phenyl carbonochloridothioate~O=C(Cl)SC1=CC=CC=C1
C7ClH5S2	phenyl chlorodithioformate~S=C(Cl)SC1=CC=CC=C1
C7ClH6NO	4-chlorobenzamide~NC(=O)C1=CC=C(Cl)C=C1~174	3-chlorobenzamide~NC(=O)C1=CC=CC(Cl)=C1~134	2-chlorobenzamide~NC(=O)C1=CC=CC=C1Cl~142	N-(2-chlorophenyl)formamide~O=CNC1=CC=CC=C1Cl	2-chlorobenzaldehyde oxime~ON=CC1=CC=CC=C1Cl~100~215
C7ClH6NS	4-chlorothiobenzamide~NC(=S)C1=CC=C(Cl)C=C1	2-chlorothiobenzamide~NC(=S)C1=CC=CC=C1Cl
C7ClH7	benzyl chloride~ClCC1=CC=CC=C1~-39~174	3-chlorotoluene~CC1=CC(Cl)=CC=C1~-48~162	2-chlorotoluene~CC1=CC=CC=C1Cl~-36~159	4-chlorotoluene~CC1=CC=C(Cl)C=C1~7~162	7-chloronorbornadiene~ClC1C2C=CC1C=C2	2-chloronorbornadiene~ClC1=CC2C=CC1C2~~136
C7ClH7O	4-chloro-3-methylphenol~CC1=C(Cl)C=CC(O)=C1~55~232	2-chloro-5-methylphenol~CC1=CC(O)=C(Cl)C=C1~46~198	5-chloro-2-methylphenol~CC1=C(O)C=C(Cl)C=C1~74~225	4-chloroanisole~COC1=CC=C(Cl)C=C1~-18~198	4-chlorobenzyl alcohol~OCC1=CC=C(Cl)C=C1~75~235	2-chloroanisole~COC1=CC=CC=C1Cl~-26~202	4-chloro-2-methylphenol~CC1=C(O)C=CC(Cl)=C1~51~223	2-chlorobenzyl alcohol~OCC1=CC=CC=C1Cl~73~230	3-chloro-2-methylphenol~CC1=C(O)C=CC=C1Cl~86~225	3-chlorobenzyl alcohol~OCC1=CC=CC(Cl)=C1~236~237	2-chloro-6-methylphenol~CC1=C(O)C(Cl)=CC=C1~130~189	2-chloro-4-methylphenol~CC1=CC(Cl)=C(O)C=C1~194~196	3-chloro-4-methylphenol~CC1=C(Cl)C=C(O)C=C1~56~228	3-chloroanisole~COC1=CC=CC(Cl)=C1~~194	2-chloro-m-cresol~CC1=C(Cl)C(O)=CC=C1~56~230
C7ClH7O2	5-chloro-2-hydroxybenzenemethanol~OCC1=C(O)C=CC(Cl)=C1~93	4-chloro-2-methoxyphenol~COC1=C(O)C=CC(Cl)=C1~17	2-chloro-5-methoxyphenol~COC1=CC(O)=C(Cl)C=C1	2-chloro-4-methoxyphenol~COC1=CC(Cl)=C(O)C=C1~46	3-chloro-2-methoxyphenol~COC1=C(O)C=CC=C1Cl~32	2-chloro-6-methoxyphenol~COC1=CC=CC(Cl)=C1O~54
C7ClH7S	4-chlorothioanisole~CSC1=CC=C(Cl)C=C1~18~170	chloromethyl phenyl sulfide~ClCSC1=CC=CC=C1	3-chlorothioanisole~CSC1=CC=CC(Cl)=C1	4-chlorobenzyl mercaptan~SCC1=CC=C(Cl)C=C1~20	4-chloro-2-methylthiophenol~CC1=C(S)C=CC(Cl)=C1
C7ClH8N	4-chloro-2-methylaniline~CC1=C(N)C=CC(Cl)=C1~30~244	5-chloro-2-methylaniline~CC1=C(N)C=C(Cl)C=C1~26~239	3-chloro-4-methylaniline~CC1=C(Cl)C=C(N)C=C1~26~233	2-chloro-6-methylaniline~CC1=C(N)C(Cl)=CC=C1~2~215	3-chloro-2-methylaniline~CC1=C(N)C=CC=C1Cl~1~245	2-chlorobenzylamine~NCC1=CC=CC=C1Cl~228	2-chloro-4-methylaniline~CC1=CC(Cl)=C(N)C=C1~7~220	4-chlorobenzylamine~NCC1=CC=C(Cl)C=C1~278	3-chlorobenzylamine~NCC1=CC=CC(Cl)=C1~98	4-chloro-3-methylaniline~CC1=C(Cl)C=CC(N)=C1~84~241	2-chloro-5-methylaniline~CC1=CC(N)=C(Cl)C=C1~30~229	3-chloro-N-methylaniline~CNC1=CC=CC(Cl)=C1~~235	4-chloro-N-methylaniline~CNC1=CC=C(Cl)C=C1~~240	2-chloro-N-methylaniline~CNC1=CC=CC=C1Cl~~218
C7ClH8NO	5-chloro-2-methoxyaniline~COC1=C(N)C=C(Cl)C=C1~84	3-chloro-4-methoxyaniline~COC1=C(Cl)C=C(N)C=C1~52	2-chloro-5-methoxyaniline~COC1=CC(N)=C(Cl)C=C1~27	4-chloro-2-methoxyaniline~COC1=C(N)C=CC(Cl)=C1~52~260	3-chloro-2-methoxyaniline~COC1=C(N)C=CC=C1Cl	2-chloro-6-ethoxypyridine~CCOC1=CC=CC(Cl)=N1	2-amino-4-chloro-5-methylphenol~CC1=CC(O)=C(N)C=C1Cl~139
C7ClH9	3-chloronortricyclene~ClC1C2CC3C(C2)C13
C7ClH9N2	2-chloro-5-methyl-1,4-phenylenediamine~CC1=CC(N)=C(Cl)C=C1N~146
C7ClH9O	ethchlorvynol~C#CC(O)(C=CCl)CC~~181	3-chloro-2-norbornanone~O=C1C2CCC(C2)C1Cl
C7ClH9Si	(chloromethylsilyl)benzene~C[SiH](Cl)C1=CC=CC=C1~~176
C7F2H10	difluoromethylidenecyclohexane~FC(F)=C1CCCCC1~~106
C7F2H14	1,1-difluoroheptane~CCCCCCC(F)F
C7F2H3N	2,6-difluorobenzonitrile~N#CC1=C(F)C=CC=C1F~31~99	2,5-difluorobenzonitrile~N#CC1=C(F)C=CC(F)=C1~33	3,4-difluorobenzonitrile~N#CC1=CC(F)=C(F)C=C1~52	3,5-difluorobenzonitrile~N#CC1=CC(F)=CC(F)=C1~86	2,4-difluorobenzonitrile~N#CC1=C(F)C=C(F)C=C1~46	2,3-difluorobenzonitrile~N#CC1=CC=CC(F)=C1F
C7F2H4	1,1-difluoro-cyclopropabenzene~FC1(F)C2=CC=CC=C21
C7F2H4O	2,3-difluorobenzaldehyde~O=CC1=CC=CC(F)=C1F~64	2,6-difluorobenzaldehyde~O=CC1=C(F)C=CC=C1F~16~192	2,4-difluorobenzaldehyde~O=CC1=C(F)C=C(F)C=C1~66	3,5-difluorobenzaldehyde~O=CC1=CC(F)=CC(F)=C1	2,5-difluorobenzaldehyde~O=CC1=C(F)C=CC(F)=C1	3,4-difluorobenzaldehyde~O=CC1=CC(F)=C(F)C=C1
C7F2H6	2,4-difluorotoluene~CC1=C(F)C=C(F)C=C1~-35~117	2,5-difluorotoluene~CC1=C(F)C=CC(F)=C1~-35~117	2,6-difluorotoluene~CC1=C(F)C=CC=C1F~~112	3,4-difluorotoluene~CC1=CC(F)=C(F)C=C1	(difluoromethyl)benzene~FC(F)C1=CC=CC=C1
C7F2H6O	2,6-difluorobenzyl alcohol~OCC1=C(F)C=CC=C1F~169	2,4-difluorobenzyl alcohol~OCC1=C(F)C=C(F)C=C1	2,4-difluoroanisole~COC1=C(F)C=C(F)C=C1~~52	2,3-difluorobenzyl alcohol~OCC1=CC=CC(F)=C1F	3,5-difluorobenzyl alcohol~OCC1=CC(F)=CC(F)=C1	3,4-difluorobenzyl alcohol~OCC1=CC(F)=C(F)C=C1	3,5-difluoroanisole~COC1=CC(F)=CC(F)=C1~~146	3,4-difluoroanisole~COC1=CC(F)=C(F)C=C1	2,5-difluorobenzyl alcohol~OCC1=C(F)C=CC(F)=C1	2,5-difluoroanisole~COC1=C(F)C=CC(F)=C1~60
C7F2H7N	3,4-difluorobenzylamine~NCC1=CC(F)=C(F)C=C1	3,5-difluorobenzylamine~NCC1=CC(F)=CC(F)=C1~262	2,6-difluorobenzylamine~NCC1=C(F)C=CC=C1F	2,5-difluorobenzylamine~NCC1=C(F)C=CC(F)=C1	2,4-difluorobenzylamine~NCC1=C(F)C=C(F)C=C1~256	N,N-difluorobenzylamine~FN(F)CC1=CC=CC=C1
C7F2H8Si	phenyl methyl difluorosilane~C[Si](F)(F)C1=CC=CC=C1
C7F3H11	trifluoromethylcyclohexane~FC(F)(F)C1CCCCC1~~107
C7F3H5	benzotrifluoride~FC(F)(F)C1=CC=CC=C1~-29~102	2,4,6-trifluorotoluene~CC1=C(F)C=C(F)C=C1F	2,3,4-trifluorotoluene~CC1=C(F)C(F)=C(F)C=C1
C7F3H9	1,1,1-trifluoro-4,4-dimethylpent-2-yne~CC(C)(C)C#CC(F)(F)F
C7FH12N	7-fluoroheptanonitrile~N#CCCCCCCF
C7FH13O2	isopropyl 2-fluorobutyrate~CCC(F)C(=O)OC(C)C	isopropyl gamma-fluorobutyrate~CC(C)OC(=O)CCCF	7-fluoroheptanoic acid~O=C(O)CCCCCCF
C7FH15	1-fluoroheptane~CCCCCCCF~-73~122
C7FH15O	7-fluoroheptan-1-ol~OCCCCCCCF
C7FH16N	7-fluoroheptylamine~NCCCCCCCF
C7FH4N	4-fluorobenzonitrile~N#CC1=CC=C(F)C=C1~35~189	2-fluorobenzonitrile~N#CC1=CC=CC=C1F~-14	3-fluorobenzonitrile~N#CC1=CC=CC(F)=C1~-16~182
C7FH4NO	2-fluoro-4-hydroxybenzonitrile~N#CC1=C(F)C=C(O)C=C1~125	4-cyano-2-fluorophenol~N#CC1=CC(F)=C(O)C=C1~134	2-cyano-3-fluorophenol~N#CC1=C(O)C=CC=C1F~156	4-fluorophenyl isocyanate~O=C=NC1=CC=C(F)C=C1	2-fluorophenyl isocyanate~O=C=NC1=CC=CC=C1F	3-fluorophenyl isocyanate~O=C=NC1=CC=CC(F)=C1
C7FH4NS	3-fluorophenyl isothiocyanate~FC1=CC(N=C=S)=CC=C1~~227	4-fluorophenyl isothiocyanate~FC1=CC=C(N=C=S)C=C1~27~228	2-fluorophenyl isothiocyanate~FC1=CC=CC=C1N=C=S~~66	2-fluorobenzothiazole~FC1=NC2=CC=CC=C2S1
C7FH5N2	5-fluoro-1H-indazole~FC1=CC2=C(C=C1)NN=C2~121	5-amino-2-fluorobenzonitrile~N#CC1=C(F)C=CC(N)=C1~94	4-amino-3-fluorobenzonitrile~N#CC1=CC(F)=C(N)C=C1~89	2-amino-6-fluorobenzonitrile~N#CC1=C(N)C=CC=C1F~126
C7FH5O	4-fluorobenzaldehyde~O=CC1=CC=C(F)C=C1~-10~182	3-fluorobenzaldehyde~O=CC1=CC=CC(F)=C1~150~173	2-fluorobenzaldehyde~O=CC1=CC=CC=C1F~-44~175	benzoyl fluoride~O=C(F)C1=CC=CC=C1~-28~154
C7FH5O2	2-fluoro-4-hydroxybenzaldehyde~O=CC1=C(F)C=C(O)C=C1~165	4-fluorobenzoic acid~O=C(O)C1=CC=C(F)C=C1~184	2-fluorobenzoic acid~O=C(O)C1=CC=CC=C1F~124	3-fluorobenzoic acid~O=C(O)C1=CC=CC(F)=C1~124	3-fluoro-4-hydroxybenzaldehyde~O=CC1=CC(F)=C(O)C=C1~122
C7FH6NO	2-fluorobenzamide~NC(=O)C1=CC=CC=C1F~118	3-fluorobenzamide~NC(=O)C1=CC=CC(F)=C1~128	4-fluorobenzamide~NC(=O)C1=CC=C(F)C=C1~156
C7FH7	4-fluorotoluene~CC1=CC=C(F)C=C1~-57~117	3-fluorotoluene~CC1=CC(F)=CC=C1~-89~116	benzyl fluoride~FCC1=CC=CC=C1~-35~142	2-fluorotoluene~CC1=CC=CC=C1F~-62~114
C7FH7O	4-fluoroanisole~COC1=CC=C(F)C=C1~-45~157	2-fluorobenzyl alcohol~OCC1=CC=CC=C1F~92	4-fluorobenzyl alcohol~OCC1=CC=C(F)C=C1~23~210	3-fluorobenzyl alcohol~OCC1=CC=CC(F)=C1~117~201	2-fluoroanisole~COC1=CC=CC=C1F~-39~154	3-fluoroanisole~COC1=CC=CC(F)=C1~-35~159	2-fluoro-5-methylphenol~CC1=CC(O)=C(F)C=C1	4-fluoro-2-methylphenol~CC1=C(O)C=CC(F)=C1~34	4-fluoro-3-methylphenol~CC1=C(F)C=CC(O)=C1~30
C7FH7O2	2-fluoro-6-methoxyphenol~COC1=CC=CC(F)=C1O
C7FH7S	4-fluorobenzyl mercaptan~FC1=CC=C(CS)C=C1	4-fluorothioanisole~CSC1=CC=C(F)C=C1	2-fluorothioanisole~CSC1=CC=CC=C1F
C7FH8N	5-fluoro-2-methylaniline~CC1=C(N)C=C(F)C=C1~38	3-fluoro-2-methylaniline~CC1=C(N)C=CC=C1F~7	3-fluorobenzylamine~NCC1=CC=CC(F)=C1~248	4-fluoro-2-methylaniline~CC1=C(N)C=CC(F)=C1~14	4-fluorobenzylamine~NCC1=CC=C(F)C=C1~183	2-fluoro-4-methylaniline~CC1=CC(F)=C(N)C=C1~3	3-fluoro-4-methylaniline~CC1=C(F)C=C(N)C=C1~32~202	4-fluoro-3-methylaniline~CC1=C(F)C=CC(N)=C1~35	2-fluoro-5-methylaniline~CC1=CC(N)=C(F)C=C1	2-fluorobenzylamine~NCC1=CC=CC=C1F~246	4-fluoro-N-methylaniline~CNC1=CC=C(F)C=C1
C7FH8NO	3-fluoro-4-methoxyaniline~COC1=C(F)C=C(N)C=C1~82	3-fluoro-2-methoxyaniline~COC1=C(N)C=CC=C1F
C7H10	norbornylene~C1=CC2CCC1C2~46~96	5,6-dihydrotoluene~CC1=CC=CCC1~~102	1,3,5-heptatriene~C=CC=CC=CC	nortricyclane~C1C2CC3C1C3C2	2-methyl-1,3-cyclohexadiene~CC1=CCCC=C1~94~110	3-methylenecyclohexene~C=C1C=CCCC1~~109	2-methyl-1-hexen-3-yne~C=C(C)C#CCC~~104	1,3-cycloheptadiene~C1=CCCCC=C1~-110~120	1-methyl-1,4-cyclohexadiene~CC1=CCC=CC1~-72~114	cyclopentylacetylene~C#CC1CCCC1	1,2-dimethylcyclopentadiene~CC1=C(C)CC=C1	2-methylhexa-1,3,5-triene~C=CC=CC(=C)C	5,5-dimethylcyclopentadiene~CC1(C)C=CC=C1	1,4-cycloheptadiene~C1=CCCC=CC1~~116	4-methylidenecyclohexene~C=C1CC=CCC1	5-methylcyclohexa-1,3-diene~CC1C=CC=CC1	1,2-dimethylidenecyclopentane~C=C1CCCC1=C	spiro(2,4)hept-4-ene~C1=CC2(CC1)CC2	3-ethenylpenta-1,4-diene~C=CC(C=C)C=C~~77	buta-2,3-dien-2-ylcyclopropane~C=C=C(C)C1CC1	3-methylhexa-1,3,5-triene~C=CC=C(C)C=C	3-ethylpent-3-en-1-yne~C#CC(=CC)CC	hepta-1,3,6-triene~C=CC=CCC=C	1,1-bis(ethenyl)cyclopropane~C=CC1(C=C)CC1	3,4-dimethylpenta-1,2,4-triene~C=C=C(C)C(=C)C	3-methyl-3-prop-1-en-2-yl-cyclopropene~C=C(C)C1(C)C=C1	3-ethylidene-1,4-pentadiene~C=CC(C=C)=CC	1-hepten-3-yne~C=CC#CCCC~~110	3-(cis-ethylidene)-1-cyclopentene~CC=C1C=CCC1	3-methylhex-3-en-1-yne~C#CC(C)=CCC~~93
C7H10N2	2,4-diaminotoluene~CC1=C(N)C=C(N)C=C1~99~292	4,5,6,7-tetrahydro-1H-indazole~C1=C2CCCCC2=NN1~84	2,5-diaminotoluene~CC1=C(N)C=CC(N)=C1~64~274	4-dimethylaminopyridine~CN(C)C1=CC=NC=C1~114~162	4-ethyl-2-pyridinamine~CCC1=CC(=N)NC=C1~67	2-(2-aminoethyl)pyridine~NCCC1=CC=CC=N1~199~213	N-methylbenzene-1,2-diamine~CNC1=CC=CC=C1N~180	2,3-diaminotoluene~CC1=C(N)C(N)=CC=C1~64~255	2-dimethylaminopyridine~CN(C)C1=CC=CC=N1~182~196	3,4-diaminotoluene~CC1=CC(N)=C(N)C=C1~90~265	benzylhydrazine~NNCC1=CC=CC=C1~112	N-methyl-1-pyridin-2-yl-methanamine~CNCC1=CC=CC=N1~64	2,6-diaminotoluene~CC1=C(N)C=CC=C1N~106~289	2-amino-4,6-dimethylpyridine~CC1=CC(C)=NC(N)=C1~61~235	N-methyl-1-pyridin-4-yl-methanamine~CNCC1=CC=NC=C1~~84	N-methyl-1-pyridin-3-yl-methanamine~CNCC1=CC=CN=C1	4-(2-aminoethyl)pyridine~NCCC1=CC=NC=C1~116~121	3,5-diaminotoluene~CC1=CC(N)=CC(N)=C1	2,3,5-trimethylpyrazine~CC1=NC(C)=C(C)N=C1~156~172	1-methyl-1-phenylhydrazine~CN(N)C1=CC=CC=C1~~229	2,6-dimethylpyridin-3-amine~CC1=NC(C)=C(N)C=C1~122~232	diallylcyanamide~C=CCN(C#N)CC=C	2,6-dimethylpyridin-4-amine~CC1=CC(N)=CC(C)=N1~192~246	N,N-dimethylpyridin-3-amine~CN(C)C1=CC=CN=C1	4-aminobenzylamine~NCC1=CC=C(N)C=C1~64	2-ethyl-3-methylpyrazine~CCC1=NC=CN=C1C~~57	m-tolylhydrazine~CC1=CC(NN)=CC=C1~192	4-amino-N-methylaniline~CNC1=CC=C(N)C=C1~36~258	2-propylpyrazine~CCCC1=NC=CN=C1~~91	heptanedinitrile~N#CCCCCCC#N~-31~155	2-ethyl-5-methylpyrazine~CCC1=CN=C(C)C=N1	tert-butylmalononitrile~CC(C)(C)C(C#N)C#N	2-(aminomethyl)aniline~NCC1=CC=CC=C1N~61~269	2-propan-2-ylbutanedinitrile~CC(C)C(C#N)CC#N	2-ethyl-6-methylpyrazine~CCC1=CN=CC(C)=N1~60
C7H10N2O	2,4-diaminoanisole~COC1=C(N)C=C(N)C=C1~68~221	3,4-diaminoanisole~COC1=CC(N)=C(N)C=C1~51	cyclamidomycin~NC(=O)C=CC1=NCCC1	2-ethyl-3-methoxypyrazine~CCC1=NC=CN=C1OC	1-cyanoacetylpyrrolidine~N#CCC(=O)N1CCCC1~74	2-ethoxy-3-methylpyrazine~CCOC1=NC=CN=C1C	p-diaminoanisole~COC1=C(N)C=CC(N)=C1~107	2-amino-2-pyridin-3-yl-ethanol~NC(CO)C1=CC=CN=C1	2-furaldehyde dimethylhydrazone~CN(C)N=CC1=CC=CO1	4,6-diamino-o-cresol~CC1=C(O)C(N)=CC(N)=C1	2-ethyl-5-methoxypyrazine~CCC1=NC=C(OC)N=C1	2-ethoxy-5-methylpyrazine~CCOC1=CN=C(C)C=N1	2-(ethoxymethyl)pyrazine~CCOCC1=NC=CN=C1	2-ethoxy-6-methylpyrazine~CCOC1=CN=CC(C)=N1	N-(2,5-dimethylpyrrol-l-yl)formamide~CC1=CC=C(C)N1NC=O	2-ethyl-6-methoxypyrazine~CCC1=NC(OC)=CN=C1
C7H10N2S	2-ethyl-3-(methylthio)pyrazine~CCC1=NC=CN=C1SC
C7H10O	exo-norbornene oxide~C1CC2CC1C1OC21~118	3-cyclohexene-1-carboxaldehyde~O=CC1CC=CCC1~1~164	5-norbornene-2-ol~OC1CC2C=CC1C2~105	2-norbornanone~O=C1CC2CCC1C2~98~170	nazarov carbinol~C=CC#CC(C)(C)O	dicyclopropyl ketone~O=C(C1CC1)C1CC1~44~161	3-methyl-2-cyclohexen-1-one~CC1=CC(=O)CCC1~-21~201	2,4-heptadienal~CCC=CC=CC=O~84	1-methoxy-1,3-cyclohexadiene~COC1=CC=CCC1~96~145	2-cyclohepten-1-one~O=C1C=CCCCC1	2,3-dimethyl-2-cyclopenten-1-one~CC1=C(C)C(=O)CC1	1-methoxycyclohexa-1,4-diene~COC1=CCC=CC1~~148	2-methyl-2-cyclohexen-1-one~CC1=CCCCC1=O~~178	1-acetyl-1-cyclopentene~CC(=O)C1=CCCC1	2-propylfuran~CCCC1=CC=CO1~~115	1-ethynylcyclopentanol~C#CC1(O)CCCC1~27~158	norbornadieone~O=C1C2CCC1CC2	4-methylcyclohex-3-en-1-one~CC1=CCC(=O)CC1~~171	4,4-dimethyl-2-cyclopenten-1-one~CC1(C)C=CC(=O)C1~~158	3-methyl-3-cyclohexen-1-one~CC1=CCCC(=O)C1~-21~201	1-cyclohexene-1-carboxaldehyde~O=CC1=CCCCC1	2-ethyl-5-methylfuran~CCC1=CC=C(C)O1~~118	2,3-dimethylpent-1-en-4-yn-3-ol~C#CC(C)(O)C(=C)C~58~248	2,4-heptadien-6-one~CC=CC=CC(C)=O~~74	2,3,4-trimethylfuran~CC1=COC(C)=C1C~~126	3-cycloheptenone~O=C1CC=CCCC1~~180	4,4-dimethyl-2-pentynal~CC(C)(C)C#CC=O	4,4-dimethyl-1-pentyne-3-one~C#CC(=O)C(C)(C)C	hept-3-yn-2-one~CCCC#CC(C)=O	2-methyl-4-hexyne-3-one~CC#CC(=O)C(C)C	2-heptyn-4-one~CC#CC(=O)CCC	2-methoxy-1,3-cyclohexadiene~COC1=CCCC=C1	5-methyl-5-hexen-3-yn-2-ol~C=C(C)C#CC(C)O	2,3,5-trimethylfuran~CC1=CC(C)=C(C)O1~~114	5-methylcyclohex-2-en-1-one~CC1CC=CC(=O)C1
C7H10O2	3-methyl-1,2-cyclohexanedione~CC1CCCC(=O)C1=O~62	3-cyclohexene-1-carboxylic acid~O=C(O)C1CC=CCC1~17~237	methyl sorbate~CC=CC=CC(=O)OC~15~180	allyl methacrylate~C=CCOC(=O)C(=C)C~-65	1-(furan-2-yl)propan-1-ol~CCC(O)C1=CC=CO1	methyl cyclopentene-1-carboxylate~COC(=O)C1=CCCC1	3-ethyl-2-hydroxy-2-cyclopenten-1-one~CCC1=C(O)C(=O)CC1~39	2-methylcyclohexane-1,3-dione~CC1C(=O)CCCC1=O~206	1-cyclohexene-1-carboxylic acid~O=C(O)C1=CCCCC1~38~241	2-acetylcyclopentanone~CC(=O)C1CCCC1=O~65	3,4-dimethyl-1,2-cyclopentanedione~CC1CC(=O)C(=O)C1C~72	2-cyclopentene-1-acetic acid~O=C(O)CC1C=CCC1	methyl 2-hexynoate~CCCC#CC(=O)OC	2-butenyl acrylate~C=CC(=O)OCC=CC	ethyl 2-pentynoate~CCC#CC(=O)OCC	exo-cis-norborn-5-ene-2,3-diol~OC1C2C=CC(C2)C1O	5-methylcyclohexane-1,3-dione~CC1CC(=O)CC(=O)C1~128	tert-butyl propiolate~C#CC(=O)OC(C)(C)C	2-(ethoxymethyl)furan~CCOCC1=CC=CO1~~149	3,4-dimethyl-2-hydroxycyclopent-2-en-1-one~CC1=C(O)C(=O)CC1C	2-(hydroxymethylene)cyclohexanone~O=C1CCCCC1=CO~84	2,2-dimethylcyclopentane-1,3-dione~CC1(C)C(=O)CCC1=O~46	2-cyclopenten-1-one ethylene ketal~C1=CC2(CC1)OCCO2	2,2,5-trimethylfuran-3-one~CC1=CC(=O)C(C)(C)O1	3,6-ethanotetrahydropyran-2-one~O=C1OC2CCC1CC2	2-ethyl-3-hydroxycyclopent-2-en-1-one~CCC1=C(O)CCC1=O	cyclopent-2-en-1-yl acetate~CC(=O)OC1C=CCC1	allyl crotonate~C=CCOC(=O)C=CC	3,5-dimethyl-1,2-cyclopentanedione~CC1CC(C)C(=O)C1=O~92	2-ethyl-1,3-cyclopentanedione~CCC1C(=O)CCC1=O~174	3,3,5-trimethylfuran-2-one~CC1=CC(C)(C)C(=O)O1	2,2-dimethyl-4,5-dimethylidene-1,3-dioxolane~C=C1OC(C)(C)OC1=C	ethyl 2-methylidenecyclopropane-1-carboxylate~C=C1CC1C(=O)OCC	6-heptynoic acid~C#CCCCCC(=O)O	3-cyclopentene-1-acetic acid~O=C(O)CC1CC=CC1	2-methoxy-3-methylcyclopent-2-en-1-one~COC1=C(C)CCC1=O	3-ethoxy-2-cyclopentenone~CCOC1=CC(=O)CC1	3-methylenecyclobutylacetate~C=C1CC(OC(C)=O)C1	3-methoxy-2,5-dimethylfuran~COC1=C(C)OC(C)=C1	2-hydroxy-5,5-dimethylcyclopent-2-en-1-one~CC1(C)CC=C(O)C1=O	2-heptynoic acid~CCCCC#CC(=O)O~64	1,2-cycloheptanedione~O=C1CCCCCC1=O~-40~108	4-methylcyclohexane-1,2-dione~CC1CCC(=O)C(=O)C1~36	1,2-dimethyl-3-carbomethoxycyclopropene~COC(=O)C1C(C)=C1C	ethyl 2-methylidenebut-3-enoate~C=CC(=C)C(=O)OCC	ethyl pent-3-ynoate~CC#CCC(=O)OCC	ethyl pent-4-ynoate~C#CCCC(=O)OCC	hepta-2,6-dienoic acid~C=CCCC=CC(=O)O
C7H10O2S	thiiran-2-ylmethyl 2-methylprop-2-enoate~C=C(C)C(=O)OCC1CS1
C7H10O3	glycidyl methacrylate~C=C(C)C(=O)OCC1CO1~-82~189	5-ethyl-3-hydroxy-4-methyl-2(5H)-furanone~CCC1OC(=O)C(O)=C1C~32	methyl 2-oxocyclopentanecarboxylate~COC(=O)C1CCCC1=O~124	2,5-dimethyl-4-methoxy-3(2H)-furanone~COC1=C(C)OC(C)C1=O	3,3-dimethylglutaric anhydride~CC1(C)CC(=O)OC(=O)C1~126	2-ethyl-4-hydroxy-5-methyl-3(2H)-furanone~CCC1OC(C)=C(O)C1=O	ethyl 2-formylcyclopropanecarboxylate~CCOC(=O)C1CC1C=O	homofuraneol~CCC1=C(O)C(=O)C(C)O1	methyl 3-oxocyclopentanecarboxylate~COC(=O)C1CCC(=O)C1	allyl acetoacetate~C=CCOC(=O)CC(C)=O~-85~198	2,2,6-trimethyl-1,3-dioxin-4-one~CC1=CC(=O)OC(C)(C)O1~12	3-ethanoyl-3-methyl-oxolan-2-one~CC(=O)C1(C)CCOC1=O	diallyl carbonate~C=CCOC(=O)OCC=C~~142	2,4,10-trioxaadamantane~C1C2CC3CC1OC(O2)O3	2,2-dimethylglutaric anhydride~CC1(C)CCC(=O)OC1=O~124	dihydro-3,3,4-trimethyl-2,5-furandione~CC1C(=O)OC(=O)C1(C)C	triacetylmethane~CC(=O)C(C(C)=O)C(C)=O~~204	2-ethyl-4-(hydroxymethyl)furan-3-one~CCC1OC=C(CO)C1=O	diacetylacetone~CC(=O)CC(=O)CC(C)=O~49
C7H10OS	1-(2-thienyl)propan-2-ol~CC(O)CC1=CC=CS1	2,5-dimethyl-3-(methylthio)furan~CSC1=C(C)OC(C)=C1	(furfurylthio)ethane~CCSCC1=CC=CO1	2,4-dimethyl-3-thiophenemethanol~CC1=CSC(C)=C1CO~80	3,3,5-trimethylthiophen-2-one~CC1=CC(C)(C)C(=O)S1	5-ethyl-2-methyl-thiophen-3-one~CCC1=CC(=O)C(C)S1	2-ethyl-5-methyl-thiophen-3-one~CCC1SC(C)=CC1=O	2,2,5-trimethylthiophen-3-one~CC1=CC(=O)C(C)(C)S1	3-methoxy-2,5-dimethyl-thiophene~COC1=C(C)SC(C)=C1	2-methoxy-3,5-dimethyl-thiophene~COC1=C(C)C=C(C)S1
C7H10OS2	3-(ethyldithio)-2-methylfuran~CCSSC1=C(C)OC=C1
C7H10S	2-propylthiophene~CCCC1=CC=CS1~~158	2-propan-2-ylthiophene~CC(C)C1=CC=CS1~~152	2,3,5-trimethylthiophene~CC1=CC(C)=C(C)S1~~164	2-ethyl-5-methylthiophene~CCC1=CC=C(C)S1~-71~160	3-ethyl-2-methyl-thiophene~CCC1=C(C)SC=C1	4-ethyl-2-methyl-thiophene~CCC1=CSC(C)=C1~-59~163	3-propylthiophene~CCCC1=CSC=C1~-88~161	2-ethyl-3-methylthiophene~CCC1=C(C)C=CS1~~161	dicyclopropylmethanethione~S=C(C1CC1)C1CC1	3-propan-2-ylthiophene~CC(C)C1=CSC=C1~~156	3-ethyl-4-methyl-thiophene~CCC1=CSC=C1C
C7H10S2	2-(isopropylthio)thiophene~CC(C)SC1=CC=CS1
C7H10S3	4,5-tetramethylene-1,3-dithiolanthione-2~S=C1SC2CCCCC2S1	5-tert-butyl-1,2-dithiole-3-thione~CC(C)(C)C1=CC(=S)SS1
C7H11N	cyclohexanecarbonitrile~N#CC1CCCCC1~12~188	3-ethyl-4-methyl-1H-pyrrole~CCC1=CNC=C1C~185	2,3,5-trimethyl-1H-pyrrole~CC1=CC(C)=C(C)N1	1,3,4-trimethylpyrrole~CC1=CN(C)C=C1C	1,2,5-trimethylpyrrole~CC1=CC=C(C)N1C~~168	1-propylpyrrole~CCCN1C=CC=C1	hept-6-enenitrile~C=CCCCCC#N	3-propyl-1H-pyrrole~CCCC1=CNC=C1	N,N-dimethylpent-4-en-2-yn-1-amine~CC=CC#CN(C)C
C7H11N3	N-(1-methylethyl)-2-pyrimidinamine~CC(C)NC1=NC=CC=N1~28	methyl bis(beta-cyanoethyl)amine~CN(CCC#N)CCC#N~48	2,4,6-triaminotoluene~CC1=C(N)C=C(N)C=C1N~120
C7H11NO	quinuclidin-3-one~O=C1CN2CCC1CC2~200	pivaloylacetonitrile~CC(C)(C)C(=O)CC#N~68	cyclohexanone cyanohydrin~N#CC1(O)CCCCC1~35~120	cyclohexyl isocyanate~O=C=NC1CCCCC1~-80~172	3-isoquinuclidone~O=C1NC2CCC1CC2	2-acetyl-3,4,5,6-tetrahydropyridine~CC(=O)C1=NCCCC1	2-hydroxy-cyclohexanecarbonitrile~N#CC1CCCCC1O	2-ethyl-4,5-dimethyloxazole~CCC1=NC(C)=C(C)O1	4,4-dimethyl-5-oxopentanenitrile~CC(C)(C=O)CCC#N	dicyclopropyl ketoxime~ON=C(C1CC1)C1CC1~67	2,5-dimethyl-4-ethyloxazole~CCC1=C(C)OC(C)=N1	2,5-diethyloxazole~CCC1=CN=C(CC)O1	1-(3,4-dihydro-2H-pyridin-1-yl)ethanone~CC(=O)N1C=CCCC1	N-cyclopropylcyclopropanecarboxamide~O=C(NC1CC1)C1CC1	5-(dimethylamino)penta-1,3-dien-1-one~CN(C)CC=CC=C=O
C7H11NO2	ethosuximide~CCC1(C)CC(=O)NC1=O~64~129	hypoglycine~C=C1CC1CC(N)C(=O)O~282	anansiol~C#CC(C)(CC)OC(N)=O~56	4-acryloylmorpholine~C=CC(=O)N1CCOCC1~-8	3,3-dimethylglutarimide~CC1(C)CC(=O)NC(=O)C1~146	arecaidine~CN1CCC=C(C(=O)O)C1~232	tert-butyl cyanoacetate~CC(C)(C)OC(=O)CC#N	1-acetyl-4-piperidone~CC(=O)N1CCC(=O)CC1~~218	isobutyl cyanoacetate~CC(C)COC(=O)CC#N~~223	butyl cyanoacetate~CCCCOC(=O)CC#N~~231	2,3-bis(hydroxymethyl)-1-methylpyrrole~CN1C=CC(CO)=C1CO	6-aminocyclohex-3-enecarboxylic acid~NC1CC=CCC1C(=O)O	1-methylpropyl cyanoacetate~CCC(C)OC(=O)CC#N	3,3-diethylazetidine-2,4-dione~CCC1(CC)C(=O)NC1=O
C7H11NOS	2-(furfurylthio)ethylamine~NCCSCC1=CC=CO1	rhodanpinacolin~CC(=O)CC(C)(C)SC#N
C7H11NS	2-isobutylthiazole~CC(C)CC1=NC=CS1~~61	cyclohexyl isothiocyanate~S=C=NC1CCCCC1~85~221	2-isopropyl-4-methylthiazole~CC1=CSC(C(C)C)=N1	N,N-dimethyl-1-thiophen-2-yl-methanamine~CN(C)CC1=CC=CS1~~78	2-sec-butylthiazole~CCC(C)C1=NC=CS1	2-ethyl-4,5-dimethylthiazole~CCC1=NC(C)=C(C)S1	2,4-dimethyl-5-ethylthiazole~CCC1=C(C)N=C(C)S1	2,5-dimethyl-4-ethylthiazole~CCC1=C(C)SC(C)=N1	2,5-diethylthiazole~CCC1=CN=C(CC)S1	2-methyl-4-propylthiazole~CCCC1=CSC(C)=N1	2,4-diethylthiazole~CCC1=CSC(CC)=N1
C7H11P	1,3,4-trimethylphosphole~CC1=CP(C)C=C1C
C7H12	norbornane~C1CC2CCC1C2~87~107	1-methylcyclohexene~CC1=CCCCC1~-120~110	tetramethylallene~CC(C)=C=C(C)C~~83	methylenecyclohexane~C=C1CCCCC1~-105~103	1,2-dimethylcyclopentene~CC1=C(C)CCC1~-90~105	4-methyl-1-cyclohexene~CC1CC=CCC1~-119~103	2,4-dimethyl-1,3-pentadiene~C=C(C)C=C(C)C~-116~94	cyclopropylmethylcyclopropane~C1CC1CC1CC1~-103~102	3-methyl-1-cyclohexene~CC1C=CCCC1~270	2-methyl-1,5-hexadiene~C=CCCC(=C)C~-129~88	5-methyl-1,3-hexadiene~C=CC=CC(C)C	2-methylhexa-2,4-diene~CC=CC=C(C)C~-75~109	2,3-dimethylpenta-1,3-diene~C=C(C)C(C)=CC	but-2-en-2-ylcyclopropane~CC=C(C)C1CC1~-86~107	2-heptyne~CC#CCCCC~~114	ethylidenecyclopentane~CC=C1CCCC1~-129~115	1,5-dimethylcyclopentene~CC1=CCCC1C~-118~99	3,4-dimethylcyclopentene~CC1C=CCC1C	4,4-dimethyl-2-pentyne~CC#CC(C)(C)C~-82~83	1,5-heptadiene~C=CCCC=CC~~94	3-methyl-1,5-hexadiene~C=CCC(C)C=C~~80	5-methyl-1-hexyne~C#CCCC(C)C~-125~91	2,4-dimethyl-1,4-pentadiene~C=C(C)CC(=C)C	tetramethylcyclopropene~CC1=C(C)C1(C)C	5-methylhex-2-yne~CC#CCC(C)C~-93~102	3,4-dimethylpent-1-yne~C#CC(C)C(C)C	1-heptyne~C#CCCCCC~-81~100	cycloheptene~C1=CCCCCC1~-55~115	5-methyl-1,4-hexadiene~C=CCC=C(C)C~~92	vinylcyclopentane~C=CC1CCCC1~-126~99	3-methyl-2,4-hexadiene~CC=CC(C)=CC~~108	hepta-2,4-diene~CC=CC=CCC	2,3-dimethyl-1,4-pentadiene~C=CC(C)C(=C)C	3,3-dimethyl-1,4-pentadiene~C=CC(C)(C)C=C	1-ethyl-1-cyclopentene~CCC1=CCCC1~-119~106	1,3-heptadiene~C=CC=CCCC	1-isopropenyl-1-methylcyclopropane~C=C(C)C1(C)CC1	but-1-en-2-ylcyclopropane~C=C(CC)C1CC1~-120~99	2-methyl-3-methylidenepent-1-ene~C=C(C)C(=C)CC~~143	3,3-dimethyl-1-pentyne~C#CC(C)(C)CC	2-methyl-3-hexyne~CCC#CC(C)C~-117~94	3,5-dimethylcyclopentene~CC1C=CC(C)C1~~80	4-methylhexa-1,3-diene~C=CC=C(C)CC	norcarane~C1CCC2CC2C1~~114	butylallene~C=C=CCCCC~~106	3-heptyne~CCC#CCCC~-130~109	3-ethylcyclopentene~CCC1C=CCC1~~98	4,4-dimethylcyclopentene~CC1(C)CC=CC1~~88	1,4-dimethylcyclopentene~CC1=CCC(C)C1~~93	3,3-dimethylcyclopentene~CC1(C)C=CCC1~~74	4-methylhexa-1,4-diene~C=CCC(C)=CC	4-methyl-2-hexyne~CC#CC(C)CC~-108~100	3-methyl-1-hexyne~C#CC(C)CCC	4,4-dimethylpent-1-yne~C#CCC(C)(C)C~-76~75	(1-methylethylidene)cyclobutane~CC(C)=C1CCC1~-58~107	3-ethyl-1-pentyne~C#CC(CC)CC~~85	4-methylhex-1-yne~C#CCC(C)CC	4-ethylcyclopentene~CCC1CC=CC1~~98	1,6-heptadiene~C=CCCCC=C~-129~89	1,3-dimethylcyclopentene~CC1=CC(C)CC1	but-1-enylcyclopropane~CCC=CC1CC1
C7H12N2	piperidinoacetonitrile~N#CCN1CCCCC1~19	1-pyrrolidinepropionitrile~N#CCCN1CCCC1	1-t-butylimidazole~CC(C)(C)N1C=CN=C1	1-butylimidazole~CCCCN1C=CN=C1	3-tert-butyl-1H-pyrazole~CC(C)(C)C1=CC=NN1~54	1-aminocyclohexanecarbonitrile~N#CC1(N)CCCCC1~32	n-butylpyrazole~CCCCN1C=CC=N1	3,4,4,5-tetramethylpyrazole~CC1=NN=C(C)C1(C)C	1,2-diethylimidazole~CCC1=NC=CN1CC
C7H12N2O	3-morpholinopropionitrile~N#CCCN1CCOCC1~20	1,3-diallylurea~C=CCNC(=O)NCC=C~92	4-(1-methylethyl)-1H-imidazole-5-methanol~CC(C)C1=C(CO)N=CN1~124	3-tert-butyl-2-pyrazolin-5-one~CC(C)(C)C1=NNC(=O)C1~210	N-but-3-enyl-N-prop-2-enyl-nitrous amide~C=CCCN(CC=C)N=O	2-(2-methyl-1H-imidazol-1-yl)propan-1-ol~CC1=NC=CN1C(C)CO	2-methyl-5-propyl-4H-pyrazol-3-one~CCCC1=NN(C)C(=O)C1~115	2-amino-4-cyclohexenecarboxamide~NC(=O)C1CC=CCC1N	3,3,5,5-tetramethylpyrazol-4-one~CC1(C)N=NC(C)(C)C1=O
C7H12N2S	bisallylthiocarbamide~C=CCNC(=S)NCC=C~49	4,4,6-trimethyl-1,3-dihydropyrimidine-2-thione~CC1=CC(C)(C)NC(=S)N1~253	4-tert-butyl-1,3-thiazol-2-amine~CC(C)(C)C1=CSC(N)=N1~101	octahydrocyclopentapyrimidine-2-thione~S=C1NCC2CCCC2N1	3,3,5,5-tetramethylpyrazole-4-thione~CC1(C)N=NC(C)(C)C1=S
C7H12O	norborneol~OC1CC2CCC1C2~124~176	2-methylcyclohexanone~CC1CCCCC1=O~-14~165	3-methylcyclohexanone~CC1CCCC(=O)C1~168~170	cyclohexanecarboxaldehyde~O=CC1CCCCC1~106~155	4-methylcyclohexanone~CC1CCC(=O)CC1~-41~171	3-cyclohexene-1-methanol~OCC1CC=CCC1	hept-2-enal~CCCCC=CC=O~~166	3-methyl-2-cyclohexen-1-ol~CC1=CC(O)CCC1	1-cyclopentylethanone~CC(=O)C1CCCC1	3-ethyl-1-pentyn-3-ol~C#CC(O)(CC)CC~-32~138	cycloheptanone~O=C1CCCCCC1~-21~180	3-methyl-1-hexyn-3-ol~C#CC(C)(O)CCC~~137	3,4-dimethyl-1-pentyn-3-ol~C#CC(C)(O)C(C)C	cyclohexylidene oxide~C1CCC2(CC1)CO2~~104	1-methoxycyclohexene~COC1=CCCCC1	hept-4-enal~CCC=CCCC=O	dicyclopropylmethanol~OC(C1CC1)C1CC1	2-ethylcyclopentanone~CCC1CCCC1=O~~158	3-methoxycyclohexene~COC1C=CCCC1	3,4-dimethylcyclopentanone~CC1CC(=O)CC1C	2-methylenehexanal~C=C(C=O)CCCC	2,2-dimethyl-4-pentenal~C=CCC(C)(C)C=O~~125	2,5-dimethylcyclopentanone~CC1CCC(C)C1=O~~146	2,2-dimethylcyclopentanone~CC1(C)CCCC1=O	2-methylidenecyclohexan-1-ol~C=C1CCCCC1O	5-methylhex-3-en-2-one~CC(=O)C=CC(C)C~~156	hept-5-en-2-one~CC=CCCC(C)=O	1,2-epoxycycloheptane~C1CCC2OC2CC1	2,4-heptadien-1-ol~CCC=CC=CCO	2,4-dimethylcyclopentanone~CC1CC(=O)C(C)C1~~152	3-ethylcyclopentanone~CCC1CCC(=O)C1	allyl methallyl ether~C=CCOCC(=C)C	2-heptyn-1-ol~CCCCC#CCO	3,4-dimethylpent-3-en-2-one~CC(=O)C(C)=C(C)C	hept-3-en-2-one~CCCC=CC(C)=O~~157	2,2,3-trimethylcyclobutanone~CC1CC(=O)C1(C)C	hepta-1,6-dien-4-ol~C=CCC(O)CC=C~~151	1-heptyn-3-ol~C#CC(O)CCCC	7-norbornanol~OC1C2CCC1CC2	2-methyl-1,5-hexadien-3-ol~C=CCC(O)C(=C)C	5-methyl-5-hexen-2-one~C=C(C)CCC(C)=O~~150	1-hepten-3-one~C=CC(=O)CCCC	4-methylhex-5-en-2-one~C=CC(C)CC(C)=O	2-hepten-4-one~CC=CC(=O)CCC~~159	2-ethyl-4-pentenal~C=CCC(C=O)CC	hept-3-enal~CCCC=CCC=O	4-heptyn-2-ol~CCC#CCC(C)O	4-methoxycyclohexene~COC1CC=CCC1	5-methyl-1,5-hexadien-3-ol~C=CC(O)CC(=C)C	5-methyl-1-hexyn-3-ol~C#CC(O)CC(C)C~~154	4-hepten-2-one~CCC=CCC(C)=O	5-methyl-1-hexen-3-one~C=CC(=O)CC(C)C	1,5-heptadien-4-ol~C=CCC(O)C=CC	2-methyl-3-hexyn-2-ol~CCC#CC(C)(C)O	(1-propenyl) (2-methyl-1-propenyl)ether~CC=COC=C(C)C	(e,e)(1-butenyl)(1-propenyl)ether~CC=COC=CCC	6-hepten-2-one~C=CCCCC(C)=O	3-heptyn-1-ol~CCCC#CCCO	6-hepten-3-one~C=CCCC(=O)CC~~142	4-heptyn-3-ol~CCC#CC(O)CC	2-isopropylidenetetrahydrofuran~CC(C)=C1CCCO1	2-vinyloxy-3-methyl-1-butene~C=COC(=C)C(C)C	3-methyl-4-hexyn-3-ol~CC#CC(C)(O)CC	2-ethenoxy-3-methyl-but-2-ene~C=COC(C)=C(C)C
C7H12O2	butyl acrylate~C=CC(=O)OCCCC~-64~147	gamma-heptalactone~CCCC1CCC(=O)O1	ethyl 3,3-dimethylacrylate~CCOC(=O)C=C(C)C~154	ethyl tiglate~CC=C(C)C(=O)OCC~~156	cyclohexanecarboxylic acid~O=C(O)C1CCCCC1~28~233	prenyl acetate~CC(=O)OCC=C(C)C~~150	2-ethoxy-3,4-dihydro-2H-pyran~CCOC1CCC=CO1~154	isobutyl acrylate~C=CC(=O)OCC(C)C~-61~137	allyl butyrate~C=CCOC(=O)CCC~-80~142	3,3-diethoxy-1-propyne~C#CC(OCC)OCC~~139	dimethyltetrahydropyrone~CC1CC(=O)CC(C)O1~~170	5-methyl-2,3-hexanedione~CC(=O)C(=O)CC(C)C~~138	tert-butyl acrylate~C=CC(=O)OC(C)(C)C~-69~120	isopropyl methacrylate~C=C(C)C(=O)OC(C)C~~130	hex-3-enyl formate~CCC=CCCOC=O~~155	methyl 2-hexenoate~CCCC=CC(=O)OC~~134	methyl trans-3-hexenoate~CCC=CCC(=O)OC	3-ethyl-2,4-pentanedione~CCC(C(C)=O)C(C)=O~132~179	ethyl 4-pentenoate~C=CCCC(=O)OCC	6-ethyltetrahydro-2H-pyran-2-one~CCC1CCCC(=O)O1	2,3-norbornanediol~OC1C2CCC(C2)C1O~141	propyl methacrylate~C=C(C)C(=O)OCCC~~140	3,3-dimethyl-2,4-pentanedione~CC(=O)C(C)(C)C(C)=O~19~173	2,3-heptanedione~CCCCC(=O)C(C)=O~~144	4-penten-1-yl acetate~C=CCCCOC(C)=O~~150	ethyl 2-methylcyclopropanecarboxylate~CCOC(=O)C1CC1C~147	ethyl pent-2-enoate~CCC=CC(=O)OCC	2-hexenyl formate~CCCC=CCOC=O	6-heptenoic acid~C=CCCCCC(=O)O~-6~226	3-methyl-3-butenyl acetate~C=C(C)CCOC(C)=O~~144	1-methylcyclopentanecarboxylic acid~CC1(C(=O)O)CCCC1	3,3-dimethylcyclobutanecarboxylic acid~CC1(C)CC(C(=O)O)C1~~204	sec-butyl acrylate~C=CC(=O)OC(C)CC~~132	1,2:6,7-diepoxyheptane~C(CC1CO1)CC1CO1	isopropyl crotonate~CC=CC(=O)OC(C)C~~146	2-methoxycyclohexanone~COC1CCCCC1=O~163~185	2-methyl-2-hexenoic acid~CCCC=C(C)C(=O)O	4,6-dimethyloxan-2-one~CC1CC(=O)OC(C)C1	methyl 5-hexenoate~C=CCCCC(=O)OC~~175	hept-4-enoic acid~CCC=CCCC(=O)O	cyclopentylacetic acid~O=C(O)CC1CCCC1~14~228	heptenoic acid~CCCCC=CC(=O)O~-19~226	3,5-heptanedione~CCC(=O)CC(=O)CC~210	2,5-norbornanediol~OC1CC2CC1CC2O	ethyl (e)-pent-3-enoate~CC=CCC(=O)OCC~~148	5-methylhexane-2,4-dione~CC(=O)CC(=O)C(C)C	2,2-dimethyl-4-pentenoic acid~C=CCC(C)(C)C(=O)O	cyclohexyl formate~O=COC1CCCCC1~73~162	butanoylacetone~CCCC(=O)CC(C)=O~~176	cyclopentyl acetate~CC(=O)OC1CCCC1~~136	methyl cyclopentanecarboxylate~COC(=O)C1CCCC1~78~154	ethyl cyclobutanecarboxylate~CCOC(=O)C1CCC1~~159	prop-2-enyl 2-methylpropanoate~C=CCOC(=O)C(C)C~~128	2,6-heptanedione~CC(=O)CCCC(C)=O~31~112	3-methylhexane-2,5-dione~CC(=O)CC(C)C(C)=O~~196	methyl 3-methylpent-2-enoate~CCC(C)=CC(=O)OC	vinyl pivalate~C=COC(=O)C(C)(C)C~~114	propyl crotonate~CC=CC(=O)OCCC	6,7-dioxabicyclo(3,2,2)nonane~C1CC2CCC(C1)OO2	methyl 2-methylpent-2-enoate~CCC=C(C)C(=O)OC	heptanolactone~O=C1CCCCCCO1	3,3-dimethylpent-4-enoic acid~C=CC(C)(C)CC(=O)O	5-methylhex-2-enoic acid~CC(C)CC=CC(=O)O	5-methyl-4-hexenoic acid~CC(C)=CCCC(=O)O	methyl 3-methyl-3-pentenoate~CC=C(C)CC(=O)OC	4-methylhex-3-enoic acid~CCC(C)=CCC(=O)O	5-heptenoic acid~CC=CCCCC(=O)O	2,4-dimethyl-2-pentenoic acid~CC(=CC(C)C)C(=O)O	1,2-dimethoxycyclopentene~COC1=C(OC)CCC1	1,5-dimethoxycyclopentene~COC1=CCCC1OC
C7H12O2S	2-(methylthio)ethyl methacrylate~C=C(C)C(=O)OCCSC
C7H12O2Si	2-(trimethylsilyloxy)furan~C[Si](C)(C)OC1=CC=CO1
C7H12O3	2-hydroxypropyl methacrylate~C=C(C)C(=O)OCC(C)O~83~90	methyl 4-methyl-3-oxopentanoate~COC(=O)CC(=O)C(C)C~-75~148	methyl 3-oxohexanoate~CCCC(=O)CC(=O)OC~-43	methyl 6-oxohexanoate~COC(=O)CCCCC=O	ethyl levulinate~CCOC(=O)CCC(C)=O~~206	ethyl 2-methylacetoacetate~CCOC(=O)C(C)C(C)=O~236	botryodiplodin~CC(=O)C1COC(O)C1C	isopropyl acetoacetate~CC(=O)CC(=O)OC(C)C~-27~186	2-ethoxyethyl acrylate~C=CC(=O)OCCOCC~-47~174	4-oxopentyl acetate~CC(=O)CCCOC(C)=O~~212	tetrahydrofurfuryl acetate~CC(=O)OCC1CCCO1~~193	1,3-propylene glycol methacrylate~C=C(C)C(=O)OCCCO	2-methoxyethyl methacrylate~C=C(C)C(=O)OCCOC	ethyl propionylacetate~CCOC(=O)CC(=O)CC~98~191	4-hydroxybutyl acrylate~C=CC(=O)OCCCCO~-112	methyl 2,2-dimethylacetoacetate~COC(=O)C(C)(C)C(C)=O	glycidyl butyrate~CCCC(=O)OCC1CO1~~193	ethyl 2-oxovalerate~CCCC(=O)C(=O)OCC~~182	3-(oxolan-2-yl)propanoic acid~O=C(O)CCC1CCCO1	propyl acetoacetate~CCCOC(=O)CC(C)=O~159~194	butyl pyruvate~CCCCOC(=O)C(C)=O	5-acetylvaleric acid~CC(=O)CCCCC(=O)O~40	methyl 2-ethylacetoacetate~CCC(C(C)=O)C(=O)OC~~182	ethyl 3-methyl-2-oxobutyrate~CCOC(=O)C(=O)C(C)C	2,5-dimethoxy-2-methyl-2,5-dihydrofuran~COC1C=CC(C)(OC)O1~~152	ethyl 3-ethoxyacrylate~CCOC=CC(=O)OCC	3-oxoheptanoic acid~CCCCC(=O)CC(=O)O	methyl 5-oxohexanoate~COC(=O)CCCC(C)=O	2-propenoic acid,1-(hydroxymethyl)propyl ester~C=CC(=O)OC(CC)CO	methyl 3-methyl-4-oxopentanoate~COC(=O)CC(C)C(C)=O~~200	ethylpropionyl acetate~CCCCC(=O)OC(C)=O
C7H12OS	2-(methylthio)cyclohexanone~CSC1CCCCC1=O
C7H12OSi	2-trimethylsilylfuran~C[Si](C)(C)C1=CC=CO1	ethyl-(furan-2-yl)-methyl-silane~CC[SiH](C)C1=CC=CO1	4-(trimethylsilyl)-3-butyn-2-one~CC(=O)C#C[Si](C)(C)C
C7H12S	butyl propargyl sulfide~C#CCSCCCC	4,4-dimethyl-2,3-dihydrothiopyran~CC1(C)C=CSCC1	2,2-dimethyl-3-propan-2-ylidene-thiirane~CC(C)=C1SC1(C)C
C7H12S2	4,6-dithia-1,8-nonadiene~C=CCSCSCC=C
C7H12SSi	2-trimethylsilylthiophene~C[Si](C)(C)C1=CC=CS1
C7H12Si	trivinylmethylsilane~C=C[Si](C)(C=C)C=C~108
C7H13N	propargyldiethylamine~CC#CN(CC)CC	N,N-diethylprop-2-yn-1-amine~C#CCN(CC)CC~~120	2-norbornanamine~NC1CC2CCC1C2~78~156	methyldiallylamine~C=CCN(C)CC=C~112	quinuclidine~C1CN2CCC1CC2~157	heptanenitrile~CCCCCCC#N~-64~183	hexahydropyrrolizine~C1CC2CCCN2C1~143~148	thancat an 10~CN1CC2CCC1C2	1-methyl-4-methylene-piperidine~C=C1CCN(C)CC1	isoquinuclidine~C1CC2CCC1CN2~174	1,1-diethylpropargylamine~C#CC(N)(CC)CC	1-dimethylamino-2-pentyne~CCC#CCN(C)C	5-methylhexanenitrile~CC(C)CCCC#N	N,N-dimethylcyclopenten-1-amine~CN(C)C1=CCCC1	N,N-dimethylcyclopent-2-en-1-amine~CN(C)C1C=CCC1	1-azetidino-isobutene~CC(C)=CN1CCC1	1-azetidino-1-butene~CCC=CN1CCC1	2,2-dimethylvaleronitrile~CCCC(C)(C)C#N	2,3,3-trimethylbutanenitrile~CC(C#N)C(C)(C)C~30
C7H13N3	hhpp~C1CN=C2NCCCN2C1~110	3-amino-5-tert-butylpyrazole~CC(C)(C)C1=CC(N)=NN1~80	N,N-dimethylhistamine~CN(C)CCC1=CN=CN1~230
C7H13NO	2-azacyclooctanone~O=C1CCCCCCN1~36~149	3-quinuclidinol~OC1CN2CCC1CC2~221	7-methoxy-3,4,5,6-tetrahydro-2H-azepine~COC1=NCCCCC1	N-methylcaprolactam~CN1CCCCCC1=O	1-acetylpiperidine~CC(=O)N1CCCCC1~-13~226	N-tert-butylacrylamide~C=CC(=O)NC(C)(C)C~128	cyclohexanecarboxamide~NC(=O)C1CCCCC1~184	1-(isopropyl)pyrrolidin-2-one~CC(C)N1CCCC1=O	N-cyclohexylformamide~O=CNC1CCCCC1~40~260	hexyl isocyanate~CCCCCCN=C=O~~163	allylmorpholine~C=CCN1CCOCC1	3-butoxypropionitrile~CCCCOCCC#N~~171	1-ethyl-4-piperidone~CCN1CCC(=O)CC1~46	2-ethyl-4,4-dimethyl-5H-1,3-oxazole~CCC1=NC(C)(C)CO1~~129	7-hydroxyheptanenitrile~N#CCCCCCCO	(1-methyl-3,6-dihydro-2H-pyridin-4-yl)methanol~CN1CC=C(CO)CC1	7-methylazepan-2-one~CC1CCCCC(=O)N1~50	cycloheptanone oxime~ON=C1CCCCCC1	N-isopropylcyclopropanecarboxamide~CC(C)NC(=O)C1CC1	5-methylazepan-2-one~CC1CCNC(=O)CC1	N-methoxycyclohexanimine~CON=C1CCCCC1	quinuclidin-4-ol~OC12CCN(CC1)CC2	2-cyclopentylacetamide~NC(=O)CC1CCCC1~146	n-propylcyclopropanecarboxamide~CCCNC(=O)C1CC1
C7H13NO2	oxazolidine e~CCC12COCN1COC2	4-piperidone ethylene ketal~C1CC2(CCN1)OCCO2	ethyl (e)-3-(dimethylamino)prop-2-enoate~CCOC(=O)C=CN(C)C	1-aminocyclohexanecarboxylic acid~NC1(C(=O)O)CCCCC1~350	1-(hydroxymethyl)azepan-2-one~O=C1CCCCCN1CO~66	methyl isonipecotate~COC(=O)C1CCNCC1	2-(dimethylamino)ethyl acrylate~C=CC(=O)OCCN(C)C~-60	2-aminocyclohexanecarboxylic acid~NC1CCCCC1C(=O)O~234	3,3-diethoxypropionitrile~CCOC(CC#N)OCC	methyl 2-(aziridin-1-yl)butanoate~CCC(C(=O)OC)N1CC1	2,2-diethoxypropionitrile~CCOC(C)(C#N)OCC	isopropyl 3-aminocrotonate~CC(N)=CC(=O)OC(C)C	4-(2,3-epoxypropyl)morpholine~C1CN(CC2CO2)CCO1	tert-butyl N-ethenylcarbamate~C=CNC(=O)OC(C)(C)C	2-hydroxycyclohexanecarboxamide~NC(=O)C1CCCCC1O	2-methoxypiperidine-1-carbaldehyde~COC1CCCCN1C=O	1-formyl-2-(methoxymethyl)pyrrolidine~COCC1CCCN1C=O
C7H13NOS	2-allylmercaptoisobutyramide~C=CCSC(C)(C)C(N)=O
C7H13NS	hexyl isothiocyanate~CCCCCCN=C=S~83~210	2-methyl-4-isopropyl-delta2-thiazoline~CC1=NC(C(C)C)CS1	2-butylthiazoline~CCCCC1=NCCS1	4,5-dihydro-2-isobutyl-1,3-thiazole~CC(C)CC1=NCCS1	2-isothiocyanatohexane~CCCCC(C)N=C=S	4-methylpentyl isothiocyanate~CC(C)CCCN=C=S~~208
C7H14	2-heptene~CC=CCCCC~-109~98	cycloheptane~C1CCCCCC1~-8~119	1,3-dimethylcyclopentane~CC1CCC(C)C1~-134~92	hept-3-ene~CCC=CCCC~-137~96	methylcyclohexane~CC1CCCCC1~-127~101	3,4-dimethyl-2-pentene~CC=C(C)C(C)C~-113~91	1,2-dimethylcyclopentane~CC1CCCC1C~-119~94	5-methylhex-2-ene~CC=CCC(C)C~-124~87	2-methyl-3-hexene~CCC=CC(C)C~-142~88	4-methylhex-2-ene~CC=CC(C)CC~-126~88	3-methyl-1-hexene~C=CC(C)CCC~~84	4,4-dimethylpent-2-ene~CC=CC(C)(C)C~-119~77	1-heptene~C=CCCCCC~-119~94	2,3,3-trimethyl-1-butene~C=C(C)C(C)(C)C~-111~78	4,4-dimethyl-1-pentene~C=CCC(C)(C)C~-137~72	3-methyl-3-hexene~CCC=C(C)CC~-142~94	gem-dimethylcyclopentane~CC1(C)CCCC1~-69~88	3-methyl-2-hexene~CC=C(C)CCC~-118~94	2-ethyl-3-methylbut-1-ene~C=C(CC)C(C)C~~86	3-ethyl-1-pentene~C=CC(CC)CC~-128~84	2-methyl-1-hexene~C=C(C)CCCC~-103~92	2-ethyl-1-pentene~C=C(CC)CCC~~94	2,4-dimethyl-2-pentene~CC(C)=CC(C)C~-128~83	2,4-dimethyl-1-pentene~C=C(C)CC(C)C~-124~82	3,4-dimethyl-1-pentene~C=CC(C)C(C)C~~82	butan-2-ylcyclopropane~CCC(C)C1CC1~~91	3-ethyl-2-pentene~CC=C(CC)CC~~95	2-methyl-2-hexene~CCCC=C(C)C~-130~95	2,3-dimethyl-1-pentene~C=C(C)C(C)CC~-137~84	ethylcyclopentane~CCC1CCCC1~-138~104	4-methyl-1-hexene~C=CCC(C)CC~-141~87	5-methyl-1-hexene~C=CCCC(C)C~~85	3,3-dimethyl-1-pentene~C=CC(C)(C)CC~-134~77	2,3-dimethyl-2-pentene~CCC(C)=C(C)C~-118~96	1,1-diethylcyclopropane~CCC1(CC)CC1~-106~89	butylcyclopropane~CCCCC1CC1~-125~99	1,1,2,2-tetramethylcyclopropane~CC1(C)CC1(C)C~-81~76	1,1-dimethyl-2-ethyl-cyclopropane~CCC1CC1(C)C	1-methyl-1-(1-methylethyl)-cyclopropane~CC(C)C1(C)CC1~~82	isopropylcyclobutane~CC(C)C1CCC1~-106~93	propylcyclobutane~CCCC1CCC1	1,2-diethylcyclopropane~CCC1CC1CC~~94
C7H14N2	N,N'-diisopropylcarbodiimide~CC(C)N=C=NC(C)C~147	3-aminoquinuclidine~NC1CN2CCC1CC2~219	diisopropylcyanamide~CC(C)N(C#N)C(C)C~-28	N-(2-cyanoethyl)diethylamine~CCN(CC)CCC#N~-60	2-amino-2,4-dimethylpentanenitrile~CC(C)CC(C)(N)C#N	3-(butylamino)propanenitrile~CCCCNCCC#N	1-tert-butyl-3-ethylcarbodiimide~CCN=C=NC(C)(C)C	7-aminoheptanenitrile~N#CCCCCCCN	3,3,5,5-tetramethyl-1-pyrazoline~CC1(C)CC(C)(C)N=N1	1,2,3-trimethyl-3,6-dihydropyridazine~CC1C=CCN(C)N1C	ethyl(pent-1-enyl)diazene~CCCC=CN=NCC
C7H14N2O	N-4-piperidinylacetamide~CC(O)=NC1CCNCC1~139	3,5-dimethyl-1-nitrosopiperidine~CC1CC(C)CN(N=O)C1	cyclohexylmethylnitrosamine~CN(N=O)C1CCCCC1	1-nitrosoazocane~O=NN1CCCCCCC1	N-(N,N-dimethylamino)ethyl acrylamide~C=CC(=O)NCCN(C)C	1-(3-aminopropyl)pyrrolidin-2-one~NCCCN1CCCC1=O	pentylidene gyromitrin~CCCCC=NN(C)C=O	dimethylaminoethoxypropionitrile~CN(C)CCOCCC#N	2,6-dimethyl-1-nitrosopiperidine~CC1CCCC(C)N1N=O~30	2-amino-1-cyclohexanecarboxamide~NC(=O)C1CCCCC1N
C7H14N2S	N,N'-diethylethylenethiourea~CCN1CCN(CC)C1=S~132	1-butyl-2-imidazolidinethione~CCCCN1CCNC1=S~78
C7H14O	4-methylcyclohexanol~CC1CCC(O)CC1~-9~173	2-methylcyclohexanol~CC1CCCCC1O~-21~167	2-heptanone~CCCCCC(C)=O~-35~151	3-heptanone~CCCCC(=O)CC~-37~146	heptanal~CCCCCCC=O~-44~153	cyclohexanemethanol~OCC1CCCCC1~-43~183	3-methylcyclohexanol~CC1CCCC(O)C1~36~174	5-methyl-2-hexanone~CC(=O)CCC(C)C~-74~139	2,4-dimethyl-3-pentanone~CC(C)C(=O)C(C)C~-68~125	2-cyclopentylethanol~OCCC1CCCC1~~183	2,3-dimethylpentanal~CCC(C)C(C)C=O~~142	3-methyl-5-hexen-3-ol~C=CCC(C)(O)CC~~70	4-heptanone~CCCC(=O)CCC~-32~144	4,4-dimethyl-2-pentanone~CC(=O)CC(C)(C)C~-64~124	3-hepten-1-ol~CCCC=CCCO~~170	allyl butyl ether~C=CCOCCCC~~116	2-ethyl-3-methylbutanal~CCC(C=O)C(C)C~130	2,2-dimethylpentan-3-one~CCC(=O)C(C)(C)C~-45~125	1-methylcyclohexanol~CC1(O)CCCCC1~26~155	4-methylhexan-2-one~CCC(C)CC(C)=O~~140	5-methyl-3-hexanone~CCC(=O)CC(C)C~~135	hept-4-en-2-ol~CCC=CCC(C)O	3-methyl-2-hexanone~CCCC(C)C(C)=O~~144	1-(isopentyloxy)ethylene~C=COCCC(C)C	2-methyl-3-hexanone~CCCC(=O)C(C)C~~134	1-cyclopentylethanol~CC(O)C1CCCC1	1,3-dimethylcyclopentanol~CC1CCC(C)(O)C1~-19	3,3-dimethyl-2-pentanone~CCC(C)(C)C(C)=O~78~132	tert-pentyl vinyl ether~C=COC(C)(C)CC	1-methoxycyclohexane~COC1CCCCC1~-74~132	3,3-diethyloxetane~CCC1(CC)COC1~~139	hept-2-en-1-ol~CCCCC=CCO	3-methyl-1-hexen-3-ol~C=CC(C)(O)CCC~134	hept-4-en-1-ol~CCC=CCCCO	4-methylhexan-3-one~CCC(=O)C(C)CC~~134	1-ethylcyclopentanol~CCC1(O)CCCC1	2-methylhex-5-en-2-ol~C=CCCC(C)(C)O~~143	2-methyl-5-hexen-3-ol~C=CCC(O)C(C)C	6-hepten-2-ol~C=CCCCC(C)O	3-methylhexanal~CCCC(C)CC=O~~145	1-hepten-3-ol~C=CC(O)CCCC~~154	3-ethylpentan-2-one~CCC(CC)C(C)=O~137~138	3,4-dimethylpentanal~CC(C)C(C)CC=O	2-hepten-4-ol~CC=CC(O)CCC~~153	2,4-dimethyl-4-penten-2-ol~C=C(C)CC(C)(C)O~~132	2,4-dimethyl-1-penten-3-ol~C=C(C)C(O)C(C)C	5-methyl-5-hexen-3-ol~C=C(C)CC(O)CC	2,3-dimethylpent-4-en-2-ol~C=CC(C)C(C)(C)O	2-methylhexanal~CCCCC(C)C=O~~141	cycloheptanol~OC1CCCCCC1~7~185	2-methyl-2-prop-2-enoxy-propane~C=CCOC(C)(C)C~~100	1-ethoxy-3-methyl-but-1-ene~CCOC=CC(C)C	5-methyl-5-hexen-2-ol~C=C(C)CCC(C)O	3-methylhex-3-en-2-ol~CCC=C(C)C(C)O	3,4-dimethyl-2-pentanone~CC(=O)C(C)C(C)C~~138	1-hepten-4-ol~C=CCC(O)CCC~~152	6-hepten-3-ol~C=CCCC(O)CC	2-methoxy-4-methyl-1-pentene~C=C(CC(C)C)OC	2-ethoxy-3-methyl-1-butene~C=C(OCC)C(C)C	2-methylhex-4-en-3-ol~CC=CC(O)C(C)C	1-methoxyhex-3-ene~CCC=CCCOC	1-propenyl isobutyl ether~CC=COCC(C)C	1-propenyl tert-butyl ether~CC=COC(C)(C)C	2-methyoxy-4-methyl-2-pentene~COC(C)=CC(C)C	oxocane~C1CCCOCCC1	2-cyclopropylbutan-2-ol~CCC(C)(O)C1CC1~~142
C7H14O2	propyl butyrate~CCCOC(=O)CCC~-95~144	2,2-dimethylpentanoic acid~CCCC(C)(C)C(=O)O~71~188	amyl acetate~CCCCCOC(C)=O~-71~149	Isoamyl acetate~CC(=O)OCCC(C)C~-78~142	ethyl pivalate~CCOC(=O)C(C)(C)C~-89~118	propyl isobutyrate~CCCOC(=O)C(C)C~~134	heptanoic acid~CCCCCCC(=O)O~-7~222	n-butyl glycidyl ether~CCCCOCC1CO1~59~171	acrolein diethyl acetal~C=CC(OCC)OCC~122~124	tert-butyl glycidyl ether~CC(C)(C)OCC1CO1~-70~152	ethyl isovalerate~CCOC(=O)CC(C)C~-99~135	2-pentyl acetate~CCCC(C)OC(C)=O	ethyl 2-methylbutyrate~CCOC(=O)C(C)CC~~133	2-methylhexanoic acid~CCCCC(C)C(=O)O~~214	2-isopropyl-4-methyl-1,3-dioxolane~CC1COC(C(C)C)O1~~128	methyl hexanoate~CCCCCC(=O)OC~-70~151	2-methoxycyclohexan-1-ol~COC1CCCCC1O~78~178	2-methylbutyl acetate~CCC(C)COC(C)=O~~139	isopropyl butyrate~CCCC(=O)OC(C)C~~129	ethyl valerate~CCCCC(=O)OCC~-91~142	isobutyl propionate~CCC(=O)OCC(C)C~-71~136	5-methylhexanoic acid~CC(C)CCCC(=O)O~~216	2,4,6-trimethyl-1,3-dioxane~CC1CC(C)OC(C)O1	butyl propionate~CCCCOC(=O)CC~-89~145	tert-amyl acetate~CCC(C)(C)OC(C)=O~~116	1,2-cycloheptanediol~OC1CCCCCC1O~64	butan-2-yl propanoate~CCC(=O)OC(C)CC~~133	1-methylcyclohexane-1,2-diol~CC1(O)CCCCC1O~81	4-methoxy-4-methyl-2-pentanone~COC(C)(C)CC(C)=O~~160	isopropyl isobutyrate~CC(C)OC(=O)C(C)C~~123	4,4-dimethylpentanoic acid~CC(C)(C)CCC(=O)O~82	methyl tert-butylacetate~COC(=O)CC(C)(C)C~~125	3-pentyl acetate~CCC(CC)OC(C)=O~~133	tert-butyl propionate~CCC(=O)OC(C)(C)C~~118	3-methylhexanoic acid~CCCC(C)CC(=O)O~85~212	2-(isobutoxymethyl)oxirane~CC(C)COCC1CO1	4,4,6-trimethyl-1,3-dioxane~CC1CC(C)(C)OCO1	4-methoxycyclohexanol~COC1CCC(O)CC1	1,2-dimethoxycyclopentane~COC1CCCC1OC	methyl 2-methylpentanoate~CCCC(C)C(=O)OC	methyl isocaproate~COC(=O)CCC(C)C	2-ethyl-2-methylbutanoic acid~CCC(C)(CC)C(=O)O~-20~207	methyl 2-ethylbutyrate~CCC(CC)C(=O)OC~~137	2-propyl-4-methyl-1,3-dioxolane~CCCC1OCC(C)O1~~145	1-(hydroxymethyl)cyclohexanol~OCC1(O)CCCCC1~74	hexyl formate~CCCCCCOC=O~-63~154	3-(oxolan-2-yl)propan-1-ol~OCCCC1CCCO1	2,2-dimethylpropyl acetate~CC(=O)OCC(C)(C)C	4-methylhexanoic acid~CCC(C)CCC(=O)O~~212	1,2-dimethylpropyl acetate~CC(=O)OC(C)C(C)C	methyl 3-methylvalerate~CCC(C)CC(=O)OC~~138	2-methyl-5-ethyl-1,3-dioxane~CCC1COC(C)OC1	2-ethyl-5-methyl-1,3-dioxane~CCC1OCC(C)CO1	3,3-dimethylpentanoic acid~CCC(C)(C)CC(=O)O~~204	2-methyl-2-prop-2-enylperoxy-propane~C=CCOOC(C)(C)C	1-methylcyclohexyl hydroperoxide~CC1(OO)CCCCC1	3,3,5,5-tetramethyl-1,2-dioxolane~CC1(C)CC(C)(C)OO1	4-hydroxy-5-methylhexan-2-one~CC(=O)CC(O)C(C)C	2-ethoxyoxane~CCOC1CCCCO1	2-methoxy-2-prop-2-enoxypropane~C=CCOC(C)(C)OC	2-ethyl-4-methyl-1,3-dioxane~CCC1OCCC(C)O1~~139	2,2,4-trimethyl-1,3-dioxane~CC1CCOC(C)(C)O1	2-methoxy-2-prop-1-enoxy-propane~CC=COC(C)(C)OC	1,1-dimethoxycyclopentane~COC1(OC)CCCC1	5-hydroxy-2-methyl-3-hexanone~CC(O)CC(=O)C(C)C	1,1-diethoxyprop-1-ene~CC=C(OCC)OCC~~134	2-butan-2-yl-1,3-dioxolane~CCC(C)C1OCCO1	2-butyl-1,3-dioxolane~CCCCC1OCCO1~~155	2-propan-2-yl-1,3-dioxane~CC(C)C1OCCCO1~~142
C7H14O2S	butyl 3-mercaptopropionate~CCCCOC(=O)CCS	n-butyl 2-methylthioacetate~CCCCOC(=O)CSC
C7H14O2Si	trimethylsilyl methacrylate~C=C(C)C(=O)O[Si](C)(C)C	trimethylsilyl crotonate~CC=CC(=O)O[Si](C)(C)C
C7H14O3	1-ethoxypropan-2-yl acetate~CCOCC(C)OC(C)=O~~159	butyl lactate~CCCCOC(=O)C(C)O~-28~186	ethyl 3-ethoxypropionate~CCOCCC(=O)OCC~-100~168	isobutyl lactate~CC(C)COC(=O)C(C)O~~182	ethyl 2-hydroxyvalerate~CCCC(O)C(=O)OCC~~175	methyl 3-hydroxyhexanoate~CCCC(O)CC(=O)OC	1-methoxypropan-2-yl propanoate~CCC(=O)OC(C)COC	2-hydroxypropyl butyrate~CCCC(=O)OCC(C)O	3-methoxybutyl acetate~COC(C)CCOC(C)=O	allyldiglycol~C=CCOCCOCCO	ethyl (r)-2-hydroxy-3-methylbutanoate~CCOC(=O)C(O)C(C)C	methyl 2-hydroxy-4-methylvalerate~COC(=O)C(O)CC(C)C	ethyl 2-hydroxy-2-methylbutyrate~CCOC(=O)C(C)(O)CC	(3-hydroxy-2,3-dimethylbutan-2-yl) formate~CC(C)(O)C(C)(C)OC=O	2-propoxyethyl acetate~CCCOCCOC(C)=O	secbutyl lactate~CCC(C)OC(=O)C(C)O	7-hydroxyheptanoic acid~O=C(O)CCCCCCO~46	diisopropyl carbonate~CC(C)OC(=O)OC(C)C	5-ethyl-1,3-dioxane-5-methanol~CCC1(CO)COCOC1	ethyl 3-hydroxy-3-methylbutanoate~CCOC(=O)CC(C)(C)O~142~180	2-isopropoxyethyl acetate~CC(=O)OCCOC(C)C	2,6-dimethoxytetrahydropyran~COC1CCCC(OC)O1	dimethyl(e)-1-propenyl orthoacetate~CC=COC(C)(OC)OC	5,5-dimethoxypentanal~COC(CCCC=O)OC	dipropyl carbonate~CCCOC(=O)OCCC~~166	t-butylperoxymethyloxirane~CC(C)(C)OOCC1CO1	ethyl 3-hydroxypentanoate~CCOC(=O)CC(O)CC	methyl 2-hydroxy-3-methylpentanoate~CCC(C)C(O)C(=O)OC	2-hydroxyethyl-2',2'-dimethylpropionate~CC(C)(C)C(=O)OCCO	4-(oxiran-2-ylmethoxy)butan-1-ol~OCCCCOCC1CO1
C7H14OS	2,4,6-trimethyl-1,3-oxathiane~CC1CC(C)SC(C)O1	3,3-dimethyl-1-methylthio-2-butanone~CSCC(=O)C(C)(C)C	methyl hexanethioate~CCCCCC(=O)SC	ethyl pentanethioate~CCCCC(=O)SCC	3-(methylthio)hexanal~CCCC(CC=O)SC	2-(butoxymethyl)thiirane~CCCCOCC1CS1	4-methyl-2-propan-2-yl-1,3-oxathiolane~CC1COC(C(C)C)S1
C7H14OSi	1-(trimethylsiloxy)-1,3-butadiene~C=CC=CO[Si](C)(C)C
C7H14S	cyclohexyl methyl sulfide~CSC1CCCCC1~-80	3-methylcyclohexanethiol~CC1CCCC(S)C1~~173	allyl sec-butyl sulfide~C=CCSC(C)CC	3-((1,1-dimethylethyl)-thio)-1-propene~C=CCSC(C)(C)C	allyl butyl sulfide~C=CCSCCCC	2-(ethylthio)-3-methyl-1-butene~C=C(SCC)C(C)C	2-propyltetrahydrothiophene~CCCC1CCCS1	cyclohexylmethanethiol~SCC1CCCCC1	3-ethylthiane~CCC1CCCSC1	t-butyl-1-propenylsulfide~CC=CSC(C)(C)C	1-(isopropylthio)-2-butene~CC=CCSC(C)C	2,4-dimethylthiane~CC1CCSC(C)C1	2-ethyl-3-methyl-thiolane~CCC1SCCC1C
C7H14S2	2,2-diethyl-1,3-dithiolane~CCC1(CC)SCCS1
C7H14Si	trimethyl(1-methyl-1,2-propadienyl)silane~C=C=C(C)[Si](C)(C)C
C7H15N	4-methylcyclohexylamine~CC1CCC(N)CC1	2,6-dimethylpiperidine~CC1CCCC(C)N1~14~128	3-methylcyclohexylamine~CC1CCCC(N)C1~74~152	N-methylcyclohexylamine~CNC1CCCCC1~-8~147	1-ethylpiperidine~CCN1CCCCC1~112~133	2-methylcyclohexylamine~CC1CCCCC1N~~150	cyclohexanemethylamine~NCC1CCCCC1~162	heptamethyleneimine~C1CCCNCCC1~29~174	allyldiethylamine~C=CCN(CC)CC~~110	cycloheptylamine~NC1CCCCCC1~-18~167	3,5-dimethylpiperidine~CC1CNCC(C)C1~~144	2-ethylpiperidine~CCC1CCCCN1~~130	n-propylcyclopropanemethylamine~CCCNCC1CC1	1-methylcyclohexan-1-amine~CC1(N)CCCCC1~40~143	2,4-dimethylpiperidine~CC1CCNC(C)C1	1-methylazepane~CN1CCCCCC1	3,3-dimethylpiperidine~CC1(C)CCCNC1~~137	n-propyl-N-methylcyclopropylamine~CCCN(C)C1CC1	2,5-dimethylpiperidine~CC1CCC(C)NC1~~134	1,2-dimethylpiperidine~CC1CCCCN1C~~145	1,4-dimethylpiperidine~CC1CCN(C)CC1	4,4-dimethylpiperidine~CC1(C)CCNCC1~~146	4-ethylpiperidine~CCC1CCNCC1~~154	1,3-dimethylpiperidine~CC1CCCN(C)C1~166	N,N-dimethylcyclopentanamine~CN(C)C1CCCC1~~151	3-propylpyrrolidine~CCCC1CCNC1	N,N-dimethylpent-2-en-3-amine~CC=C(CC)N(C)C
C7H15NO	diethylglycidylamine~CCN(CC)CC1CO1	2-piperidinoethanol~OCCN1CCCCC1~18~202	2-piperidineethanol~OCCC1CCCCN1~69~204	1-methyl-3-piperidinemethanol~CN1CCCC(CO)C1~~142	N,N-diisopropylformamide~CC(C)N(C=O)C(C)C~10	N,N-dipropylformamide~CCCN(C=O)CCC~~208	4-isopropylmorpholine~CC(C)N1CCOCC1~~151	N,N-diethylpropionamide~CCC(=O)N(CC)CC~~191	1-methyl-2-pyrrolidineethanol~CN1CCCC1CCO	4-piperidineethanol~OCCC1CCNCC1~132~228	1-ethyl-3-hydroxypiperidine~CCN1CCCC(O)C1~~94	2-(dimethylamino)cyclopentan-1-ol~CN(C)C1CCCC1O	N-ethyl-4-hydroxypiperidine~CCN1CCC(O)CC1	1-methyl-2-piperidinemethanol~CN1CCCCC1CO	N,N-dimethylpivalamide~CN(C)C(=O)C(C)(C)C	N-methylhexanamide~CCCCCC(=O)NC	2,4-dimethyl-3-pentanone oxime~CC(C)C(=NO)C(C)C~34~181	3-(dimethylamino)-2,2-dimethylpropanal~CN(C)CC(C)(C)C=O	heptanamide~CCCCCCC(N)=O~95	diethylaminoacetone~CCN(CC)CC(C)=O~~70	N,N-dimethylvaleramide~CCCCC(=O)N(C)C~-51	4-dimethylamino-3-methyl-2-butanone~CC(=O)C(C)CN(C)C	N-(3-methylbutyl)acetamide~CC(=O)NCCC(C)C~~222	(1-ethylpyrrolidin-2-yl)methanol~CCN1CCCC1CO	N-heptan-2-ylidenehydroxylamine~CCCCCC(C)=NO	5-(ethylamino)pentan-2-one~CCNCCCC(C)=O	n-butylpropanamide~CCCCNC(=O)CC	n-propylbutanamide~CCCNC(=O)CCC	2-tert-butyl-1,2-oxazolidine~CC(C)(C)N1CCCO1	N,N-dimethyl-2-(prop-2-en-1-yloxy)ethanamine~C=CCOCCN(C)C	N-ethylvaleramide~CCCCC(=O)NCC	N-(5-methylhexan-2-ylidene)hydroxylamine~CC(CCC(C)C)=NO~~196	enanthaldoxime~CCCCCCC=NO~58~195
C7H15NO2	emylcamate~CCC(C)(CC)OC(N)=O~57	3-tert-butyl-dl-alanine~CC(C)(C)CC(N)C(=O)O	2-aminoheptanoic acid~CCCCCC(N)C(=O)O~274	ethyl butylcarbamate~CCCCNC(=O)OCC~-22~221	7-aminoheptanoic acid~NCCCCCCC(=O)O~186	2-methylleucine~CC(C)CC(C)(N)C(=O)O	3-amino-5-methylhexanoic acid~CC(C)CC(N)CC(=O)O	N-(2-hydroxypropyl)morpholine~CC(O)CN1CCOCC1	ethyl diethylcarbamate~CCOC(=O)N(CC)CC~~168	3-pyrrolidino-1,2-propanediol~OCC(O)CN1CCCC1	homoleucine~CC(C)CCC(N)C(=O)O~280	ethyl N-(2-methylpropyl)carbamate~CCOC(=O)NCC(C)C~-65	2-(dimethylamino)ethyl propionate~CCC(=O)OCCN(C)C~~168	N-hydroxyheptanamide~CCCCCCC(=O)NO~80	2-amino-3-ethylpentanoic acid~CCC(CC)C(N)C(=O)O	homoisoleucine~CCC(C)CC(N)C(=O)O	2-amino-3-methylhexanoic acid~CCCC(C)C(N)C(=O)O	methyl d-leucinate~COC(=O)C(N)CC(C)C	ethyl 3-(methylamino)butanoate~CCOC(=O)CC(C)NC	4-(2-methoxyethyl)morpholine~COCCN1CCOCC1	hexyl carbamate~CCCCCCOC(N)=O	ethyl N-tert-butylcarbamate~CCOC(=O)NC(C)(C)C	heptyl nitrite~CCCCCCCON=O	butyl N-ethylcarbamate~CCCCOC(=O)NCC
C7H15NOS	ethiolate~CCSC(=O)N(CC)CC
C7H15NOSi	N-trimethylsilyl-2-pyrrolidinone~C[Si](C)(C)N1CCCC1=O	(3-cyanopropyl)dimethylmethoxysilane~CO[Si](C)(C)CCCC#N
C7H15NS	2-n-butylthiazolidine~CCCCC1NCCS1
C7H15NS2	di(propan-2-yl)carbamodithioic acid~CC(C)N(C(=S)S)C(C)C	dipropyldithiocarbamic acid~CCCN(CCC)C(=S)S	ethyl N,N-diethylcarbamodithioate~CCSC(=S)N(CC)CC	1,2,4,6-tetramethylthialdine~CC1SC(C)N(C)C(C)S1
C7H16	Heptane~CCCCCCC~-91~98	2,2,3-trimethylbutane~CC(C)C(C)(C)C~-25~81	3-methylhexane~CCCC(C)CC~-119~91	2-methylhexane~CCCCC(C)C~-118~90	3-ethylpentane~CCC(CC)CC~-119~93	3,3-dimethylpentane~CCC(C)(C)CC~-134~86	2,3-dimethylpentane~CCC(C)C(C)C~-124~90	2,4-dimethylpentane~CC(C)CC(C)C~-119~80	2,2-dimethylpentane~CCCC(C)(C)C~-124~79
C7H16N2	2-(aminomethyl)-1-ethylpyrrolidine~CCN1CCCC1CN	1-isopropylpiperazine~CC(C)N1CCNCC1~~160	3-pyrrolidin-1-ylpropan-1-amine~NCCCN1CCCC1~216	N-(2-aminoethyl)piperidine~NCCN1CCCCC1~68~186	1-amino-2,6-dimethylpiperidine~CC1CCCC(C)N1N	1-propylpiperazine~CCCN1CCNCC1~~167	1-ethylpiperidin-3-amine~CCN1CCCC(N)C1~~155	trimethylpiperazine~CC1CN(C)CCN1C~~150	4-methylcyclohexane-1,3-diamine~CC1CCC(N)CC1N	N'-tert-butyl-N,N-dimethylformamidine~CN(C)C=NC(C)(C)C	1,2-dimethyl-1,2-diazepane~CN1CCCCCN1C	N,N-dimethyl-N'-isobutyl-formamidine~CC(C)CN=CN(C)C	1,2,3-trimethyl-1,2-diazinane~CC1CCCN(C)N1C	N,N-dimethylpiperidin-1-amine~CN(C)N1CCCCC1	N-(methylideneamino)-n-propyl-propan-1-amine~C=NN(CCC)CCC	N'-butan-2-yl-N,N-dimethyl-methanimidamide~CCC(C)N=CN(C)C	1,2-diethylpyrazolidine~CCN1CCCN1CC	1,2,2,3-tetramethylimidazolidine~CN1CCN(C)C1(C)C	N,N,N',N'-tetramethylprop-1-ene-1,3-diamine~CN(C)C=CCN(C)C
C7H16N2O	1-piperazinepropanol~OCCCN1CCNCC1~208	N-(3-aminopropyl)morpholine~NCCCN1CCOCC1~-15~220	diptocarpamidine~CC(C)NC(=O)NC(C)C~192	1-morpholin-4-ylpropan-2-amine~CC(N)CN1CCOCC1	lucel-3~CC(C)(C)N=NC(C)(C)O	n-butyl-n-propyl-nitrous amide~CCCCN(CCC)N=O	1,3-dipropylurea~CCCNC(=O)NCCC~105~255	3-(dimethylamino)-N,N-dimethyl-propanamide~CN(C)CCC(=O)N(C)C	1-butyl-3,3-dimethylurea~CCCCNC(=O)N(C)C	N-(nitrosomethyl)hexan-1-amine~CCCCCCNCN=O
C7H16N2S	N,N'-diisopropylthiourea~CC(C)NC(=S)NC(C)C~142	1,3-dipropylthiourea~CCCNC(=S)NCCC~70
C7H16O	1-heptanol~CCCCCCCO~-33~178	2-methyl-1-hexanol~CCCCC(C)CO~~168	2-heptanol~CCCCCC(C)O~80~159	butyl isopropyl ether~CCCCOC(C)C~~107	2,4-dimethyl-3-pentanol~CC(C)C(O)C(C)C~-70~142	triethylcarbinol~CCC(O)(CC)CC~-13~142	2-methyl-2-hexanol~CCCCC(C)(C)O~62~142	tert-butyl isopropyl ether~CC(C)OC(C)(C)C~-88~87	1-methoxyhexane~CCCCCCOC~~125	2,3,3-trimethylbutan-2-ol~CC(C)(C)C(C)(C)O~17~128	neoheptanol~CCCC(C)(C)CO~~166	2,3-dimethyl-1-pentanol~CCC(C)C(C)CO	2-ethylpentan-1-ol~CCCC(CC)CO~~107	3-heptanol~CCCCC(O)CC~187~163	5-methyl-1-hexanol~CC(C)CCCCO~62~170	ethyl tert-amyl ether~CCOC(C)(C)CC~~102	2,3-dimethyl-2-pentanol~CCC(C)C(C)(C)O~~130	3-methyl-3-hexanol~CCCC(C)(O)CC~148	2-methyl-3-hexanol~CCCC(O)C(C)C~~141	5-methylhexan-3-ol~CCC(O)CC(C)C~~147	2,4-dimethyl-2-pentanol~CC(C)CC(C)(C)O~-20~133	2,2-dimethyl-3-pentanol~CCC(O)C(C)(C)C~9~136	2,4-dimethyl-1-pentanol~CC(C)CC(C)CO~~158	1-ethoxypentane~CCCCCOCC~~118	3,4-dimethyl-1-pentanol~CC(C)C(C)CCO~~165	ethyl isopentyl ether~CCOCCC(C)C~~112	5-methyl-2-hexanol~CC(C)CCC(C)O~138~151	4-methyl-1-hexanol~CCC(C)CCCO~~171	2-ethoxypentane~CCCC(C)OCC~~106	4-heptanol~CCCC(O)CCC~-41~161	2,3-dimethyl-3-pentanol~CCC(C)(O)C(C)C~-30~140	4-methylhexan-3-ol~CCC(C)C(O)CC~~150	3-methyl-1-hexanol~CCCC(C)CCO~~172	4,4-dimethyl-2-pentanol~CC(O)CC(C)(C)C~52~137	1-propoxybutane~CCCCOCCC~~117	3,3-dimethyl-2-pentanol~CCC(C)(C)C(C)O~~148	3,4-dimethyl-2-pentanol~CC(C)C(C)C(C)O	3-methylhexan-2-ol~CCCC(C)C(C)O~~153	4,4-dimethylpentan-1-ol~CC(C)(C)CCCO~~160	3-ethylpentan-2-ol~CCC(CC)C(C)O~~149	2,3,3-trimethylbutanol~CC(CO)C(C)(C)C	sec-butyl isopropyl ether~CCC(C)OC(C)C~~100	2-ethyl-2-methylbutan-1-ol~CCC(C)(CC)CO~~156	2-ethyl-3-methylbutan-1-ol~CCC(CO)C(C)C	2-methyl-2-propoxy-propane~CCCOC(C)(C)C~~97	2-propoxybutane~CCCOC(C)CC~~110	2-methoxy-2-methyl-pentane~CCCC(C)(C)OC	3-methoxyhexane~CCCC(CC)OC	3-ethylpentan-1-ol~CCC(CC)CCO	3,3-dimethylpentan-1-ol~CCC(C)(C)CCO~~167	3-ethoxypentane~CCOC(CC)CC	2-methyl-1-propoxy-propane~CCCOCC(C)C~~108	1-methoxy-4-methyl-pentane~COCCCC(C)C	2-methoxy-2,3-dimethyl-butane~COC(C)(C)C(C)C	3-methoxy-3-methyl-pentane~CCC(C)(CC)OC	2-methoxy-4-methyl-pentane~COC(C)CC(C)C	2,2,3-trimethyl-1-butanol~CC(C)C(C)(C)CO~~157	2-methoxy-3-methyl-pentane~CCC(C)C(C)OC	2-methyl-1-propan-2-yloxy-propane~CC(C)COC(C)C	2-methoxyhexane~CCCCC(C)OC
C7H16O2	2-(1,1-dimethylethyl)-1,3-propanediol~CC(C)(C)C(CO)CO~60	2-(propan-2-yloxymethoxy)propane~CC(C)OCOC(C)C~~118	1-tert-butoxy-2-propanol~CC(O)COC(C)(C)C	2,2-diethyl-1,3-propanediol~CCC(CC)(CO)CO~61~244	1-butoxy-2-propanol~CCCCOCC(C)O~~172	1-(propoxymethoxy)propane~CCCOCOCCC~-97~140	1-(2-methylpropoxy)propan-2-ol~CC(C)COCC(C)O~~165	propionaldehyde diethyl acetal~CCOC(CC)OCC~~121	2-(1,1-dimethylethoxy)-1-propanol~CC(CO)OC(C)(C)C~~152	2,2-diethoxypropane~CCOC(C)(C)OCC~-65~101	2-methyl-2-propyl-1,3-propanediol~CCCC(C)(CO)CO~62~234	3-butoxy-1-propanol~CCCCOCCCO	2,5-dioxanonane~CCCCOCCOC~~145	2-pentoxyethanol~CCCCCOCCO	1,7-heptanediol~OCCCCCCCO~22~262	1-(1-ethoxyethoxy)propane~CCCOC(C)OCC	4-methoxy-4-methyl-2-pentanol~COC(C)(C)CC(C)O~~164	1-tert-butoxy-2-methoxyethane~COCCOC(C)(C)C~~132	2,4-dimethyl-1,5-pentanediol~CC(CO)CC(C)CO	1,2-heptanediol~CCCCCC(O)CO~~90	2,4-dimethyl-2,4-pentanediol~CC(C)(O)CC(C)(C)O	2-ethyl-1,3-pentanediol~CCC(O)C(CC)CO	1,5-dimethoxypentane~COCCCCCOC~~156	2-hydroperoxyheptane~CCCCCC(C)OO	2,2-dimethyl-1,3-pentanediol~CCC(O)C(C)(C)CO~61	3-(2-methylpropoxy)propan-1-ol~CC(C)COCCCO	heptane-1,4-diol~CCCC(O)CCCO	2-isopropyl-2-methylpropane-1,3-diol~CC(C)C(C)(CO)CO~64	4-hydroperoxy-n-heptane~CCCC(CCC)OO	3-hydroperoxy-n-heptane~CCCCC(CC)OO	heptyl hydroperoxide~CCCCCCCOO	1,3-diethoxypropane~CCOCCCOCC~~141	2,4-heptanediol~CCCC(O)CC(C)O	1,1-dimethoxy-3-methylbutane~COC(CC(C)C)OC	1,3-heptanediol~CCCCC(O)CCO	2-(butan-2-yl)propane-1,3-diol~CCC(C)C(CO)CO	3,3-dimethylpentane-1,5-diol~CC(C)(CCO)CCO	2,3-heptanediol~CCCCC(O)C(C)O	heptane-2,6-diol~CC(O)CCCC(C)O	1,5-heptanediol~CCC(O)CCCCO	2-methylhexane-2,5-diol~CC(O)CCC(C)(C)O	3,4-dimethylpentane-1,4-diol~CC(CCO)C(C)(C)O	1-(2-ethoxyethoxy)propane~CCCOCCOCC~~139	1,1-dimethoxy-2-methylbutane~CCC(C)C(OC)OC	2,2-dimethoxypentane~CCCC(C)(OC)OC	2,2-dimethoxy-3-methylbutane~COC(C)(OC)C(C)C	1,1-dimethoxy-2,2-dimethylpropane~COC(OC)C(C)(C)C	2,2-dimethylpentane-1,5-diol~CC(C)(CO)CCCO	5-methylhexane-1,5-diol~CC(C)(O)CCCCO	2-propylbutane-1,4-diol~CCCC(CO)CCO	1-ethoxypentan-3-ol~CCOCCC(O)CC
C7H16O2S	diethoxy ethylthiomethane~CCOC(OCC)SCC	2-thia-5-oxa-4,7-dimethylheptan-7-ol~CSCC(C)OCC(C)O
C7H16O2Si	vinylmethyldiethoxysilane~C=C[Si](C)(OCC)OCC~~133	ethyl trimethylsilylacetate~CCOC(=O)C[Si](C)(C)C~~158	2-(trimethylsilyl)ethyl acetate~CC(=O)OCC[Si](C)(C)C~~162	trimethylsilyl butanoate~CCCC(=O)O[Si](C)(C)C~~1440
C7H16O3	dipropylene glycol monomethyl ether~COC(C)COC(C)CO~-80~203	triethyl orthoformate~CCOC(OCC)OCC~-76~145	1-(1-methoxypropan-2-yloxy)propan-2-ol~COCC(C)OCC(C)O	3-(1,1-dimethylethoxy)-1,2-propanediol~CC(C)(C)OCC(O)CO	1,3-diethoxy-2-propanol~CCOCC(O)COCC	1-ethoxy-2-(2-methoxyethoxy)ethane~CCOCCOCCOC~-72~179	2-(2-isopropoxyethoxy)ethanol~CC(C)OCCOCCO	1,1,3-trimethoxybutane~COC(C)CC(OC)OC~~157	1,2,3-heptanetriol~CCCCC(O)C(O)CO	1-(2-methoxypropoxy)propan-2-ol~COC(C)COCC(C)O	1,1,1-trimethoxy-2-methylpropane~COC(OC)(OC)C(C)C~~132	trimethyl orthobutyrate~CCCC(OC)(OC)OC~~146	2-(2-propoxyethoxy)ethanol~CCCOCCOCCO~-53~215	3-(3-methoxypropoxy)propan-1-ol~COCCCOCCCO	methoxyacetaldehyde diethyl acetal~CCOC(COC)OCC~~146	1,3,3-trimethoxybutane~COCCC(C)(OC)OC~~64	1-(2-ethoxyethoxy)propan-2-ol~CCOCCOCC(C)O	3,3-diethoxy-1-propanol~CCOC(CCO)OCC	2-tert-pentylperoxyethanol~CCC(C)(C)OOCCO	1,4,7-heptanetriol~OCCCC(O)CCCO
C7H16OS	3-(methylthio)-1-hexanol~CCCC(CCO)SC
C7H16OSi	but-1-enoxy(trimethyl)silane~CCC=CO[Si](C)(C)C	trimethyl(2-methylprop-1-enoxy)silane~CC(C)=CO[Si](C)(C)C
C7H16S	1-heptanethiol~CCCCCCCS~-43~177	isobutyl propyl sulfide~CCCSCC(C)C	n-butyl-n-propyl sulfide~CCCCSCCC~~158	n-hexyl methyl sulfide~CCCCCCSC~-67	iso-propyl-n-butyl sulfide~CCCCSC(C)C~~145	2-methylhexane-2-thiol~CCCCC(C)(C)S~~146	ethyl pentyl sulfide~CCCCCSCC	2-heptanethiol~CCCCCC(C)S~-141~164	tert-butyl isopropyl sulfide~CC(C)SC(C)(C)C
C7H16S2	propyl n-butyl disulfide~CCCCSSCCC	isopropyl n-butyl disulphide~CCCCSSC(C)C	2,2-bis(ethylthio)propane~CCSC(C)(C)SCC	n-propyl sec-butyl disulfide~CCCSSC(C)CC
C7H16S2Si	2-trimethylsilyl-1,3-dithiane~C[Si](C)(C)C1SCCCS1
C7H16S3	tris(ethylthio)methane~CCSC(SCC)SCC
C7H16Si	diethyl(methyl)(vinyl)silane~C=C[Si](C)(CC)CC	1,1-dimethylsilinane~C[Si]1(C)CCCCC1~131~132	trimethyl(2-methylprop-2-en-1-yl)silane~C=C(C)C[Si](C)(C)C~~113
C7H17N	heptylamine~CCCCCCCN~-23~153	2-aminoheptane~CCCCCC(C)N~102~141	1,3-dimethylpentylamine~CCC(C)CC(C)N~~132	dimethylisoamylamine~CC(C)CCN(C)C~135	N-methylhexylamine~CCCCCCNC~~127	N,N-diethyl propanamine~CCCN(CC)CC~~112	5-methylhexan-2-amine~CC(C)CCC(C)N~~132	butylisopropylamine~CCCCNC(C)C~~124	4-aminoheptane~CCCC(N)CCC~~140	N-tert-butylisopropylamine~CC(C)NC(C)(C)C~~98	N-ethyl-3-methyl-butan-2-amine~CCNC(C)C(C)C	diethylisopropylamine~CCN(CC)C(C)C~132	N,N-diisopropylmethylamine~CC(C)N(C)C(C)C~~110	N-methyldipropylamine~CCCN(C)CCC~~115	3-heptanamine~CCCCC(N)CC~~141	n-propylbutylamine~CCCCNCCC~~134	N,N-dimethyl neopentylamine~CN(C)CC(C)(C)C	N-ethylpentylamine~CCCCCNCC~~136	2,4-dimethylpentan-3-amine~CC(C)C(N)C(C)C~~126	3-methylhexan-1-amine~CCCC(C)CCN~~149	isobutyl-propyl-amine~CCCNCC(C)C~~124	N-ethyl-N-methyl-1-butanamine~CCCCN(C)CC~~117	N,N,2-trimethylbutan-1-amine~CCC(C)CN(C)C	2,4-dimethyl-2-pentanamine~CC(C)CC(C)(C)N~~122	dimethyl-2-pentylamine~CCCC(C)N(C)C	methylethyl-sec-butylamine~CCC(C)N(C)CC	ethylisobutylmethylamine~CCN(C)CC(C)C~~106	dimethyl-3-pentylamine~CCC(CC)N(C)C~~116	dimethyl-1,2-dimethylpropylamine~CC(C)C(C)N(C)C	4-methyl-1-hexylamine~CCC(C)CCCN	methylethyl-tert-butylamine~CCN(C)C(C)(C)C~~110	dimethyl-1,1-dimethylpropylamine~CCC(C)(C)N(C)C	methylpropylisopropylamine~CCCN(C)C(C)C
C7H17N3	2-ethyl-1,1,3,3-tetramethyl-guanidine~CCN=C(N(C)C)N(C)C
C7H17NO	3-butoxypropylamine~CCCCOCCCN	3-diethylamino-1-propanol~CCN(CC)CCCO~74~190	3-dimethylamino-2,2-dimethyl-1-propanol~CN(C)CC(C)(C)CO	2-(pentylamino)ethanol~CCCCCNCCO~~215	1-diethylamino-2-propanol~CCN(CC)CC(C)O~~157	2-diethylamino-propan-1-ol~CCN(CC)C(C)CO	5-amino-2,2-dimethylpentanol~CC(C)(CO)CCCN	2-(3-methylbutylamino)ethanol~CC(C)CCNCCO	4-amino-2-methyl-3-hexanol~CCC(N)C(O)C(C)C
C7H17NO2	isopropyldiethanolamine~CC(C)N(CCO)CCO	1,1-diethoxytrimethylamine~CCOC(OCC)N(C)C~179	n-propyldiethanolamine~CCCN(CCO)CCO	3-tert-butylamino-1,2-propanediol~CC(C)(C)NCC(O)CO~84	3-(diethylamino)-1,2-propanediol~CCN(CC)CC(O)CO~~234	1-amino-3,3-diethoxypropane~CCOC(CCN)OCC	1,1'-(methylimino)dipropan-2-ol~CC(O)CN(C)CC(C)O
C7H17NOSi	4-(trimethylsilyl)morpholine~C[Si](C)(C)N1CCOCC1~~160
C7H17NSi	trimethylsilylpyrrolidine~C[Si](C)(C)N1CCCC1	2-(aziridin-1-yl)ethyl-trimethyl-silane~C[Si](C)(C)CCN1CC1
C7H18N2	3-diethylaminopropylamine~CCN(CC)CCCN~-60~165	N,N-diethyl-N'-methylethylenediamine~CCN(CC)CCNC~~158	1,3-bis(dimethylamino)propane~CN(C)CCCN(C)C~37~144	N,N,N',N'-tetramethyl-1,2-diaminopropane~CC(CN(C)C)N(C)C~178	N,N'-diethyl-1,3-propanediamine~CCNCCCNCC	1,7-diaminoheptane~NCCCCCCCN~25~224	N,N,2,2-tetramethyl-1,3-propanediamine~CN(C)CC(C)(C)CN~~156	2-(N-ethylmethylamino)ethyldimethylamine~CCN(C)CCN(C)C	butyltrimethylhydrazine~CCCCN(C)N(C)C	tert-butyl trimethylhydrazine~CN(C)N(C)C(C)(C)C	methyl-triethylhydrazine~CCN(C)N(CC)CC	heptylhydrazine~CCCCCCCNN	1,1,2-trimethyl-2-(2-methylpropyl)hydrazine~CC(C)CN(C)N(C)C
C7H18N2O	2-((2-(dimethylamino)ethyl)methylamino)ethanol~CN(C)CCN(C)CCO~~207	1,3-bis(dimethylamino)-2-propanol~CN(C)CC(O)CN(C)C~122~182	1-amino-3-(diethylamino)propan-2-ol~CCN(CC)CC(O)CN~~223	N-(3-methoxypropyl)propane-1,3-diamine~COCCCNCCCN
C7H18N2Si	tert-butyl(trimethylsilyl)diazene~CC(C)(C)N=N[Si](C)(C)C
C7H18O2Si	trimethylsilyl tert-butyl peroxide~CC(C)(C)OO[Si](C)(C)C
C7H18OSi	butoxytrimethylsilane~CCCCO[Si](C)(C)C~~122	triethyl(methoxy)silane~CC[Si](CC)(CC)OC~~141
C7H18OSi2	pentamethylvinyldisiloxane~C=C[Si](C)(C)O[Si](C)(C)C~~120
C7H18SSi	(butylthio)trimethylsilane~CCCCS[Si](C)(C)C
C7H18Si	tert-butyl(trimethyl)silane~CC(C)(C)[Si](C)(C)C
C7H18Si2	ethenyl-dimethyl-trimethylsilyl-silane~C=C[Si](C)(C)[Si](C)(C)C~~120
C7H19N3	N,N-bis(3-aminopropyl)methylamine~CN(CCCN)CCCN~-30~232	spermidine~NCCCCNCCCN~24~129	1,4,7-trimethyldiethylenetriamine~CNCCN(C)CCNC
C7H19NOSi	3-(ethoxydimethylsilyl)propylamine~CCO[Si](C)(C)CCCN	(aminobutyl)dimethylmethoxysilane~CO[Si](C)(C)CCCCN	N,N-dimethyl-2-trimethylsilyloxy-ethanamine~CN(C)CCO[Si](C)(C)C~~140
C7H19NSi	N,N-diethyl-1,1,1-trimethylsilylamine~CCN(CC)[Si](C)(C)C~-10~126	tert-butylaminotrimethylsilane~CC(C)(C)N[Si](C)(C)C	(ch3)3sich2ch2n(ch3)2~CN(C)CC[Si](C)(C)C
C7H20SSi2	bis(trimethylsilyl)methanethiol~C[Si](C)(C)C(S)[Si](C)(C)C
C7H20Si2	bis(trimethylsilyl)methane~C[Si](C)(C)C[Si](C)(C)C~-71~132	ethylpentamethyldisilane~CC[Si](C)(C)[Si](C)(C)C
C7H21NSi2	heptamethyldisilazane~CN([Si](C)(C)C)[Si](C)(C)C~~171	N,N-dimethylaminopentamethyldisilane~CN(C)[Si](C)(C)[Si](C)(C)C
C7H3N3	pyridine-3,4-dicarbonitrile~N#CC1=C(C#N)C=NC=C1~80	pyridine-2,4-dicarbonitrile~N#CC1=CC(C#N)=NC=C1~90
C7H4O2	6-(oxomethylidene)cyclohexa-2,4-dien-1-one~O=C=C1C=CC=CC1=O
C7H4O2S	1,3-benzoxathiol-2-one~O=C1OC2=CC=CC=C2S1
C7H4O3	1,3-benzodioxol-2-one~O=C1OC2=CC=CC=C2O1~120	4,6-cycloheptadiene-1,2,3-trione~O=C1C=CC=CC(=O)C1=O	3,6-cycloheptadiene-1,2,5-trione~O=C1C=CC(=O)C(=O)C=C1
C7H4OS2	1,3-benzodithiol-2-one~O=C1SC2=CC=CC=C2S1
C7H4S3	3H-1,2-benzodithiole-3-thione~S=C1SSC2=CC=CC=C12	1,3-benzodithiole-2-thione~S=C1SC2=CC=CC=C2S1
C7H5N	3-ethynylpyridine~C#CC1=CC=CN=C1~34	benzonitrile~N#CC1=CC=CC=C1~-13~191	2-ethynylpyridine~C#CC1=CC=CC=N1~77	4-ethynylpyridine~C#CC1=CC=NC=C1
C7H5N3	1,4,5-triazanaphthalene~C1=CN=C2N=CC=NC2=C1~148	1,6,7-triazanaphthalene~C1=CN=C2C=NN=CC2=C1~152	1,2,4-benzotriazine~C1=CC=C2N=NC=NC2=C1~76~238	3-butene-1,1,1-tricarbonitrile~C=CCC(C#N)(C#N)C#N
C7H5NO	2-hydroxybenzonitrile~N#CC1=CC=CC=C1O~98~149	4-hydroxybenzonitrile~N#CC1=CC=C(O)C=C1~113	phenyl isocyanate~O=C=NC1=CC=CC=C1~-30~166	2-furanacrylonitrile~N#CC=CC1=CC=CO1~38~96	1,2-benzisoxazole~C1=CC=C2ON=CC2=C1~139	benzoxazole~C1=CC=C2OC=NC2=C1~29~185	3-cyanophenol~N#CC1=CC=CC(O)=C1~83	phenyl cyanate~N#COC1=CC=CC=C1~51	anthranil~C1=CC2=CON=C2C=C1~~215
C7H5NO2	1,2-benzisoxazol-3(2H)-one~OC1=NOC2=CC=CC=C21~146	2-benzoxazolinone~O=C1NC2=CC=CC=C2O1~140~335	2,6-pyridinedicarboxaldehyde~O=CC1=CC=CC(C=O)=N1~124	2-furoylacetonitrile~N#CCC(=O)C1=CC=CO1~79	3,5-dihydroxybenzonitrile~N#CC1=CC(O)=CC(O)=C1~188
C7H5NOS	2(3H)-benzothiazolone~O=C1NC2=CC=CC=C2S1~139~360	1,2-benzisothiazolin-3-one~O=C1NSC2=CC=CC=C12~158	2-mercaptobenzoxazole~S=C1NC2=CC=CC=C2O1~195	2-thenoylacetonitrile~N#CCC(=O)C1=CC=CS1~134	5-acetylthiophene-2-carbonitrile~CC(=O)C1=CC=C(C#N)S1~78	4-isothiocyanatophenol~OC1=CC=C(N=C=S)C=C1~180
C7H5NS	phenyl isothiocyanate~S=C=NC1=CC=CC=C1~-21~220	benzothiazole~C1=CC=C2SC=NC2=C1~2~235	1,2-benzisothiazole~C1=CC=C2SN=CC2=C1	phenyl thiocyanate~N#CSC1=CC=CC=C1~211~232	3-(thien-2-yl)acrylonitrile~N#CC=CC1=CC=CS1
C7H5NS2	2-mercaptobenzothiazole~S=C1NC2=CC=CC=C2S1~182
C7H6	1,2-diethynylcyclopropane~C#CC1CC1C#C	1,3,5-norcaratriene~C1=CC=C2CC2=C1	5-ethenylidenecyclopenta-1,3-diene~C=C=C1C=CC=C1	1,1-diethynylcyclopropane~C#CC1(C#C)CC1~~100	cyclohepta-1,2,4,6-tetraene~C1=CC=CC=CC=1
C7H6N2	4-methyl-3-pyridinecarbonitrile~CC1=C(C#N)C=NC=C1~46	5-methyl-3-pyridinecarbonitrile~CC1=CC(C#N)=CN=C1~84	benzimidazole~C1=CC=C2NC=NC2=C1~172	1H-indazole~C1=CC=C2NN=CC2=C1~146~269	anthranilonitrile~N#CC1=CC=CC=C1N~51~263	7-azaindole~C1=CN=C2NC=CC2=C1~107~270	4-aminobenzonitrile~N#CC1=CC=C(N)C=C1~86	3-aminobenzonitrile~N#CC1=CC=CC(N)=C1~53~289	3-pyridineacetonitrile~N#CCC1=CC=CN=C1~100	6-methylpyridine-2-carbonitrile~CC1=NC(C#N)=CC=C1~73	2-cyano-3-methylpyridine~CC1=CC=CN=C1C#N~86	2-pyridylacetonitrile~N#CCC1=CC=CC=N1~24	5-cyano-2-picoline~CC1=NC=C(C#N)C=C1~85	imidazo(1,2-a)pyridine~C1=CC2=NC=CN2C=C1
C7H6N2O	2-hydroxybenzimidazole~O=C1NC2=CC=CC=C2N1~315	3-cyano-6-methyl-2-pyridone~CC1=CC=C(C#N)C(=O)N1~192	1H-indazol-3-ol~O=C1NNC2=CC=CC=C12~252	2-aminobenzoxazole~NC1=NC2=CC=CC=C2O1~130	(3-methoxyallylidene)malononitrile~COC=CC=C(C#N)C#N	5-methylbenzofurazan~CC1=CC2=NON=C2C=C1	1-methyl-2-oxopyridine-3-carbonitrile~CN1C=CC=C(C#N)C1=O~140
C7H6N2S	2-mercaptobenzimidazole~S=C1NC2=CC=CC=C2N1~316	2-aminobenzothiazole~NC1=NC2=CC=CC=C2S1~132	5-thiophen-2-yl-1H-pyrazole~C1=CSC(C2=CC=NN2)=C1~98	6-aminobenzothiazole~NC1=CC=C2N=CSC2=C1~87
C7H6O	Benzaldehyde~O=CC1=CC=CC=C1~-57~179	4-methylene-2,5-cyclohexadiene-1-one~C=C1C=CC(=O)C=C1	tropone~O=C1C=CC=CC=C1~-5
C7H6O2	Benzoic acid~O=C(O)C1=CC=CC=C1~122~250	p-toluquinone~CC1=CC(=O)C=CC1=O~68	1,3-benzodioxole~C1=CC=C2OCOC2=C1~-18~169	2-furanacrolein~O=CC=CC1=CC=CO1~52~135	salicylaldehyde~O=CC1=CC=CC=C1O~-7~208	4-hydroxybenzaldehyde~O=CC1=CC=C(O)C=C1~116~310	tropolone~O=C1C=CC=CC=C1O~50	3-hydroxybenzaldehyde~O=CC1=CC=CC(O)=C1~106~240	4-methyl-o-benzoquinone~CC1=CC(=O)C(=O)C=C1	phenyl formate~O=COC1=CC=CC=C1~35~176
C7H6O2S	thiosalicylic acid~O=C(O)C1=CC=CC=C1S~168	3-(2-thienyl)acrylic acid~O=C(O)C=CC1=CC=CS1~144	4-mercaptobenzoic acid~O=C(O)C1=CC=C(S)C=C1~218	2-hydroxybenzenecarbothioic s-acid~O=C(S)C1=CC=CC=C1O~33
C7H6O3	salicylic acid~O=C(O)C1=CC=CC=C1O~159~211	3-(2-furyl)acrylic acid~O=C(O)C=CC1=CC=CO1~142	4-hydroxybenzoic acid~O=C(O)C1=CC=C(O)C=C1~213	3,5-dihydroxybenzaldehyde~O=CC1=CC(O)=CC(O)=C1~146	2,4-dihydroxybenzaldehyde~O=CC1=C(O)C=C(O)C=C1~135	3-hydroxybenzoic acid~O=C(O)C1=CC=CC(O)=C1~201	3,4-dihydroxybenzaldehyde~O=CC1=CC(O)=C(O)C=C1~153	sesamol~OC1=CC2=C(C=C1)OCO2~65	2,5-dihydroxybenzaldehyde~O=CC1=C(O)C=CC(O)=C1~100	3-hydroxytropolone~O=C1C=CC=CC(O)=C1O	methoxybenzoquinone~COC1=CC(=O)C=CC1=O~139	2,3-dihydroxybenzaldehyde~O=CC1=CC=CC(O)=C1O~108~235	1-cyclopentene-1,2-dicarboxylic anhydride~O=C1OC(=O)C2=C1CCC2	perbenzoic acid~O=C(OO)C1=CC=CC=C1~42~105	1-(2-furyl)propane-1,2-dione~CC(=O)C(=O)C1=CC=CO1~64	3-(3-furyl)acrylic acid~O=C(O)C=CC1=COC=C1~154
C7H6OS	2-mercapto-2,4,6-cycloheptatrien-1-one~OC1=CC=CC=CC1=S~55	thiobenzoic acid~O=C(S)C1=CC=CC=C1~24	3-(2-thienyl)acrylaldehyde~O=CC=CC1=CC=CS1
C7H6OS2	2-hydroxydithiobenzoic acid~O=C1C=CC=CC1=C(S)S~49
C7H6S2	benzenecarbodithioic acid~S=C(S)C1=CC=CC=C1~208	4-methylbenzodithiete~CC1=CC2=C(C=C1)SS2
C7H6Si	triethynyl(methyl)silane~C#C[Si](C)(C#C)C#C
C7H7N	2-vinylpyridine~C=CC1=CC=CC=N1~-50~160	4-vinylpyridine~C=CC1=CC=NC=C1	N-methyleneaniline~C=NC1=CC=CC=C1~200	3-vinylpyridine~C=CC1=CC=CN=C1~~162	3,4-cyclobutenopyridine~C1=CC2=C(C=N1)CC2	2,3-cyclobutenopyridine~C1=CN=C2CCC2=C1	phenylmethanimine~N=CC1=CC=CC=C1
C7H7N3	1H-benzimidazol-7-amine~NC1=C2N=CNC2=CC=C1~120	2-aminobenzimidazole~NC1=NC2=CC=CC=C2N1~232	5-methyl-1H-benzotriazole~CC1=CC2=NNN=C2C=C1~81	1H-indazol-3-amine~NC1=NNC2=CC=CC=C21~154	5-aminoindazole~NC1=CC2=C(C=C1)NN=C2~176	1-methylbenzotriazole~CN1N=NC2=CC=CC=C21~64~270	2-hydrazinobenzonitrile~N#CC1=CC=CC=C1NN	2-methylbenzotriazole~CN1N=C2C=CC=CC2=N1
C7H7NO	3-acetylpyridine~CC(=O)C1=CC=CN=C1~14~225	2-acetylpyridine~CC(=O)C1=CC=CC=N1~83~209	6-methyl-2-pyridinecarboxaldehyde~CC1=NC(C=O)=CC=C1~32	formanilide~O=CNC1=CC=CC=C1~46~271	4-aminobenzaldehyde~NC1=CC=C(C=O)C=C1~72	benzamide~NC(=O)C1=CC=CC=C1~128~306	4-acetylpyridine~CC(=O)C1=CC=NC=C1~16~224	3-aminobenzaldehyde~NC1=CC(C=O)=CC=C1~29	2-aminobenzaldehyde~NC1=CC=CC=C1C=O~40~82	benzaldehyde oxime~ON=CC1=CC=CC=C1~36~200	2-nitrosotoluene~CC1=CC=CC=C1N=O~72	p-nitrosotoluene~CC1=CC=C(N=O)C=C1~48	2-aminotropone~NC1=CC=CC=CC1=O~100	m-nitrosotoluene~CC1=CC(N=O)=CC=C1~53
C7H7NO2	4-aminobenzoic acid~NC1=CC=C(C(=O)O)C=C1~188	anthranilic acid~NC1=CC=CC=C1C(=O)O~145	salicylamide~NC(=O)C1=CC=CC=C1O~140	4-hydroxybenzamide~NC(=O)C1=CC=C(O)C=C1~162	6-methoxy-3-pyridinecarboxaldehyde~COC1=NC=C(C=O)C=C1~48	5-methylnicotinic acid~CC1=CC(C(=O)O)=CN=C1~215	3-pyridineacetic acid~O=C(O)CC1=CC=CN=C1~144	3-aminobenzoic acid~NC1=CC(C(=O)O)=CC=C1~180	methyl nicotinate~COC(=O)C1=CC=CN=C1~40~204	N-hydroxybenzamide~O=C(NO)C1=CC=CC=C1~128	1,3-benzodioxol-5-amine~NC1=CC2=C(C=C1)OCO2~42	6-methylpicolinic acid~CC1=NC(C(=O)O)=CC=C1~96	methyl isonicotinate~COC(=O)C1=CC=NC=C1~10~209	4-hydroxybenzaldehyde oxime~O=C1C=CC(=CNO)C=C1~112	methyl picolinate~COC(=O)C1=CC=CC=N1~19	6-methylnicotinic acid~CC1=NC=C(C(=O)O)C=C1~213	p-nitrosoanisole~COC1=CC=C(N=O)C=C1~24	4-pyridineacetic acid~O=C(O)CC1=CC=NC=C1~141	phenyl carbamate~NC(=O)OC1=CC=CC=C1~150	2-methyl-4-nitrosophenol~CC1=C(O)C=CC(N=O)=C1~157	3-acetoxypyridine~CC(=O)OC1=CC=CN=C1	vii tropolone~NC1=CC=C(O)C(=O)C=C1~177	4-aminotropolone~NC1=CC(=O)C(O)=CC=C1	N-methyl-3-formyl-2(1H)-pyridone~CN1C=CC=C(C=O)C1=O	salicylaldoxime~O=C1C=CC=CC1=CNO~57	3-(2-furyl)acrylamide~NC(=O)C=CC1=CC=CO1	benzyl nitrite~O=NOCC1=CC=CC=C1
C7H7NOS	3-formyl-2-methylthiopyridine~CSC1=NC=CC=C1C=O	N-methyl-3-formyl-2(1H)-pyridinethione~CN1C=CC=C(C=O)C1=S
C7H7NS	thiobenzamide~NC(=S)C1=CC=CC=C1~117~180
C7H8	Toluene~CC1=CC=CC=C1~-95~111	2,5-norbornadiene~C1=CC2C=CC1C2~-19~90	quadricyclane~C1C2C3C2C2C1C32~~112	cycloheptatriene~C1=CC=CCC=C1~-75~116	spiro(2,4)hepta-4,6-diene~C1=CC2(C=C1)CC2	methyl divinyl acetylene~C=CC#CC(=C)C	3-methylene-1,4-cyclohexadiene~C=C1C=CCC=C1	6-methylfulvene~CC=C1C=CC=C1	5-methylidenecyclohexa-1,3-diene~C=C1C=CC=CC1	3-methylhexa-1,2,4,5-tetraene~C=C=CC(C)=C=C	1-ethenyl-1-ethynyl-cyclopropane~C#CC1(C=C)CC1	1,6-heptadiyne~C#CCCCC#C~-85~111	3,3-dimethylpenta-1,4-diyne~C#CC(C)(C)C#C
C7H8N2	1-methyl-2-pyrroleacetonitrile~CN1C=CC=C1CC#N~28	pyrrole-1-propionitrile~N#CCCN1C=CC=C1	isopropenylpyrazine~C=C(C)C1=NC=CN=C1	2-ethenyl-5-methyl-pyrazine~C=CC1=CN=C(C)C=N1~66	1,5-dimethyl-1H-pyrrole-2-carbonitrile~CC1=CC=C(C#N)N1C~54	2-ethenyl-6-methyl-pyrazine~C=CC1=CN=CC(C)=N1~74	N-methyl-1-pyridin-4-yl-methanimine~CN=CC1=CC=NC=C1	benzylidenehydrazine~NN=CC1=CC=CC=C1~16
C7H8N2O	3-aminobenzamide~NC(=O)C1=CC=CC(N)=C1~116	anthranilamide~NC(=O)C1=CC=CC=C1N~112~300	3-pyridineacetamide~N=C(O)CC1=CC=CN=C1~123	benzohydrazide~NNC(=O)C1=CC=CC=C1~115	N-methyl-N-nitrosoaniline~CN(N=O)C1=CC=CC=C1~15	1-phenylurea~NC(=O)NC1=CC=CC=C1~147~238	N-methylnicotinamide~CNC(=O)C1=CC=CN=C1~104	1-formyl-2-phenylhydrazine~O=CNNC1=CC=CC=C1~142	N-methyl-N-(2-pyridyl)formamide~CN(C=O)C1=CC=CC=N1	2-acetyl-3-methylpyrazine~CC(=O)C1=NC=CN=C1C	3-acetamidopyridine~CC(=O)NC1=CC=CN=C1	4-acetamidopyridine~CC(=O)NC1=CC=NC=C1~148	2-(1-ethoxyethylidene)propanedinitrile~CCOC(C)=C(C#N)C#N~91	2-acetyl-5-methylpyrazine~CC(=O)C1=CN=C(C)C=N1	4-aminobenzamide~NC(=O)C1=CC=C(N)C=C1~183	methyl picolinimidate~COC(=N)C1=CC=CC=N1	6-methylnicotinamide~CC1=NC=C(C(N)=O)C=C1~197	1-(4-methylpyrimidin-2-yl)ethan-1-one~CC(=O)C1=NC=CC(C)=N1	1-(pyrazin-2-yl)propan-2-one~CC(=O)CC1=NC=CN=C1	1-(6-methyl-2-pyrazinyl)ethanone~CC(=O)C1=CN=CC(C)=N1	salicylaldehyde hydrazone~NNC=C1C=CC=CC1=O~96	2-hydroxybenzamidine~NC(N)=C1C=CC=CC1=O	2,5-diaminotropone~NC1=CC=C(N)C(=O)C=C1
C7H8N2S	phenylthiourea~NC(=S)NC1=CC=CC=C1~154
C7H8N4O2	Theobromine~CN1C=NC2=C1C(=O)NC(=O)N2C~357
C7H8O	benzyl alcohol~OCC1=CC=CC=C1~-16~205	p-cresol~CC1=CC=C(O)C=C1~35~202	m-cresol~CC1=CC(O)=CC=C1~12~202	o-cresol~CC1=CC=CC=C1O~31~191	anisole~COC1=CC=CC=C1~-37~154	dehydronorcamphor~O=C1CC2C=CC1C2	nortricyclanone~O=C1C2CC3C(C2)C13	2-norbornen-7-one~O=C1C2C=CC1CC2	7-hydroxynorbornadiene~OC1C2C=CC1C=C2	3,5-cycloheptadien-1-one~O=C1CC=CC=CC1
C7H8O2	guaiacol~COC1=CC=CC=C1O~28~204	4-methoxyphenol~COC1=CC=C(O)C=C1~54~253	salicyl alcohol~OCC1=CC=CC=C1O~87	methylhydroquinone~CC1=C(O)C=CC(O)=C1~125~283	orcinol~CC1=CC(O)=CC(O)=C1~107~287	4-hydroxybenzyl alcohol~OCC1=CC=C(O)C=C1~124~252	3-methoxyphenol~COC1=CC=CC(O)=C1~-17~244	4-methylbenzene-1,2-diol~CC1=CC(O)=C(O)C=C1~65~258	3-methylbenzene-1,2-diol~CC1=C(O)C(O)=CC=C1~68~248	furylacetone~CC(=O)CC1=CC=CO1~29~180	2-methylresorcinol~CC1=C(O)C=CC=C1O~120~265	3-hydroxybenzyl alcohol~OCC1=CC=CC(O)=C1~73	4,6-dimethyl-2H-pyran-2-one~CC1=CC(=O)OC(C)=C1~52~245	2-acetyl-5-methylfuran~CC(=O)C1=CC=C(C)O1~2~74	4-methylresorcinol~CC1=C(O)C=C(O)C=C1~105~270	2,6-dimethyl-4H-pyran-4-one~CC1=CC(=O)C=C(C)O1~132~251	2-propionylfuran~CCC(=O)C1=CC=CO1~28~79	oxabicyclooctenone~O=C1CC2C=CCC2O1~46	propargyl methacrylate~C#CCOC(=O)C(=C)C	5-ethyl-2-furaldehyde~CCC1=CC=C(C=O)O1	4,5-dimethyl-2-furaldehyde~CC1=C(C)OC(C=O)=C1	2,5-norbornanedione~O=C1CC2CC1CC2=O
C7H8O2S	4,5-dimethyl-2-thiophenecarboxylic acid~CC1=C(C)SC(C(=O)O)=C1~211	furfuryl thioacetate~CC(=O)SCC1=CC=CO1	methyl 3-thienylacetate~COC(=O)CC1=CSC=C1	ethyl 2-thiophenecarboxylate~CCOC(=O)C1=CC=CS1~~218	3-thiophen-2-ylpropanoic acid~O=C(O)CCC1=CC=CS1	1-(2-furylthio)acetone~CC(=O)CSC1=CC=CO1	3-(2-furanylthio)propanal~O=CCCSC1=CC=CO1	4-methoxy-6-methyl-2-thiopyrone~COC1=CC(=S)OC(C)=C1	6-methyl-2-methylthio-4-pyrone~CSC1=CC(=O)C=C(C)O1
C7H8O3	ethyl 2-furoate~CCOC(=O)C1=CC=CO1~34~197	3-methoxybenzene-1,2-diol~COC1=CC=CC(O)=C1O~43	ethyl maltol~CCC1=C(O)C(=O)C=CO1~91	furfuryl acetate~CC(=O)OCC1=CC=CO1~~182	2-methylphloroglucinol~CC1=C(O)C=C(O)C=C1O~214	3,5-dihydroxybenzyl alcohol~OCC1=CC(O)=CC(O)=C1~182	2-methoxyhydroquinone~COC1=C(O)C=CC(O)=C1~90	2-furanpropanoic acid~O=C(O)CCC1=CC=CO1~58~229	5-methoxyresorcinol~COC1=CC(O)=CC(O)=C1~80	allylsuccinic anhydride~C=CCC1CC(=O)OC1=O	2-methoxyresorcinol~COC1=C(O)C=CC=C1O~90	gentisyl alcohol~OCC1=C(O)C=CC(O)=C1~100	4-methoxy-6-methyl-2H-pyran-2-one~COC1=CC(=O)OC(C)=C1~88	sarkomycin~C=C1C(=O)CCC1C(=O)O	methyl 3-methyl-2-furoate~COC(=O)C1=C(C)C=CO1~37	5-methylpyrogallol~CC1=CC(O)=C(O)C(O)=C1	ethyl 3-furoate~CCOC(=O)C1=COC=C1~~94	methyl 2-methylfuran-3-carboxylate~COC(=O)C1=C(C)OC=C1	methyl 5-methyl-2-furoate~COC(=O)C1=CC=C(C)O1~~205	2,4-dihydroxybenzyl alcohol~OCC1=C(O)C=C(O)C=C1	2-methoxy-6-methyl-4H-pyran-4-one~COC1=CC(=O)C=C(C)O1	3-propan-2-ylfuran-2,5-dione~CC(C)C1=CC(=O)OC1=O
C7H8OS	2-hydroxythioanisole~CSC1=CC=CC=C1O~84	2-acetyl-5-methylthiophene~CC(=O)C1=CC=C(C)S1~28~232	4-(methylthio)phenol~CSC1=CC=C(O)C=C1~84~113	2-methoxybenzenethiol~COC1=CC=CC=C1S~310	4-methoxybenzenethiol~COC1=CC=C(S)C=C1~294	2-propionylthiophene~CCC(=O)C1=CC=CS1	3-methoxybenzenethiol~COC1=CC=CC(S)=C1~266	5-ethyl-2-thiophenecarboxaldehyde~CCC1=CC=C(C=O)S1	2-acetyl-3-methylthiophene~CC(=O)C1=C(C)C=CS1	2-acetyl-4-methylthiophene~CC(=O)C1=CC(C)=CS1	2-mercaptobenzyl alcohol~OCC1=CC=CC=C1S~30	4,5-dimethylthiophene-2-carboxaldehyde~CC1=C(C)SC(C=O)=C1
C7H8OS2	(2-thienylthio)acetone~CC(=O)CSC1=CC=CS1	1-(5-methyl-1,2-dithiol-3-ylidene)propan-2-one~CC(=O)C=C1C=C(C)SS1
C7H8S	p-toluenethiol~CC1=CC=C(S)C=C1~43~199	benzyl mercaptan~SCC1=CC=CC=C1~-30~199	thioanisole~CSC1=CC=CC=C1~127~194	o-toluenethiol~CC1=CC=CC=C1S~15~192	3-methylbenzenethiol~CC1=CC(S)=CC=C1~-20~196
C7H8S2	toluene-3,4-dithiol~CC1=CC(S)=C(S)C=C1~29	4-(methylthio)thiophenol~CSC1=CC=C(S)C=C1~42	methyl phenyl disulfide~CSSC1=CC=CC=C1
C7H8S3	4,5,6,7-tetrahydro-1,2-benzodithiole-3-thione~S=C1SSC2=C1CCCC2~92	4,5-tetramethylene-1,2-dithiol-3-thione~S=C1SC2=C(CCCC2)S1
C7H9N	2,6-lutidine~CC1=CC=CC(C)=N1~-6~144	2,4-dimethylpyridine~CC1=CC(C)=NC=C1~-64~158	3,5-dimethylpyridine~CC1=CN=CC(C)=C1~-6~172	3,4-dimethylpyridine~CC1=C(C)C=NC=C1~-10~179	2,3-lutidine~CC1=CC=CN=C1C~184	p-toluidine~CC1=CC=C(N)C=C1~43~201	benzylamine~NCC1=CC=CC=C1~10~185	o-toluidine~CC1=CC=CC=C1N~-14~200	2,5-dimethylpyridine~CC1=CN=C(C)C=C1~-14~157	N-methylaniline~CNC1=CC=CC=C1~-57~197	m-toluidine~CC1=CC(N)=CC=C1~-31~203	3-cyclohexene-1-carbonitrile~N#CC1CC=CCC1	1-cyanocyclohexene~N#CC1=CCCCC1	4-ethylpyridine~CCC1=CC=NC=C1~-90~168	3-ethylpyridine~CCC1=CC=CN=C1~-77~166	1-cyclopentenylacetonitrile~N#CCC1=CCCC1	2-ethylpyridine~CCC1=CC=CC=N1~-63~149	N-methyl-di(2-propynyl)-amine~C#CCN(C)CC#C	cyclopentylideneacetonitrile~N#CC=C1CCCC1	2-cyclohexene-1-carbonitrile~N#CC1C=CCCC1	4,4-dimethylpent-2-ynenitrile~CC(C)(C)C#CC#N
C7H9N3	methylphenyltriazene~CN=NNC1=CC=CC=C1~38	4-aminobenzamidine~N=C(N)C1=CC=C(N)C=C1~182	3-(2-methyl-1H-imidazol-1-yl)propanenitrile~CC1=NC=CN1CCC#N~56
C7H9NO	o-anisidine~COC1=CC=CC=C1N~6~221	p-anisidine~COC1=CC=C(N)C=C1~58~243	4-amino-m-cresol~CC1=C(N)C=CC(O)=C1~179	m-anisidine~COC1=CC=CC(N)=C1~-1~251	p-tolylhydroxylamine~CC1=CC=C(NO)C=C1~96	3-(1-hydroxyethyl)pyridine~CC(O)C1=CC=CN=C1	2-pyridineethanol~OCCC1=CC=CC=N1~-8	2-aminobenzyl alcohol~NC1=CC=CC=C1CO~84~273	2-acetyl-1-methylpyrrole~CC(=O)C1=CC=CN1C~~200	2-propionylpyrrole~CCC(=O)C1=CC=CN1~52~228	4-pyridineethanol~OCCC1=CC=NC=C1~13	2-amino-4-methylphenol~CC1=CC(N)=C(O)C=C1~136	o-tolylhydroxylamine~CC1=CC=CC=C1NO~43	5-amino-o-cresol~CC1=C(O)C=C(N)C=C1~161	4-amino-2-methylphenol~CC1=C(O)C=CC(N)=C1~176	1-ethylpyrrole-2-carbaldehyde~CCN1C=CC=C1C=O	3-amino-4-methylphenol~CC1=C(N)C=C(O)C=C1~158	4-aminobenzyl alcohol~NC1=CC=C(CO)C=C1~64	2-amino-5-methylphenol~CC1=CC(O)=C(N)C=C1~162	3-aminobenzyl alcohol~NC1=CC(CO)=CC=C1~94	o-benzylhydroxylamine~NOCC1=CC=CC=C1~232	3-amino-5-methylphenol~CC1=CC(N)=CC(O)=C1~138	6-methyl-2-pyridinemethanol~CC1=NC(CO)=CC=C1~96	2-(methylamino)phenol~CNC1=CC=CC=C1O	4-cyanocyclohexene oxide~N#CC1CCC2OC2C1	1-ethyl-2(1H)-pyridinone~CCN1C=CC=CC1=O	2-ethoxypyridine~CCOC1=CC=CC=N1~122	2-amino-3-methylphenol~CC1=C(N)C(O)=CC=C1~158	3-amino-2-methylphenol~CC1=C(N)C=CC=C1O~126	3-acetyl-1-methylpyrrole~CC(=O)C1=CN(C)C=C1	4-ethoxypyridine~CCOC1=CC=NC=C1	2-(methoxymethyl)pyridine~COCC1=CC=CC=N1
C7H9NO2	deferiprone~CC1=C(O)C(=O)C=CN1C~262	N-isopropylmaleimide~CC(C)N1C(=O)C=CC1=O~83	methyl 1-methylpyrrole-2-carboxylate~COC(=O)C1=CC=CN1C	2,6-pyridinedimethanol~OCC1=CC=CC(CO)=N1~114	n-propylmaleimide~CCCN1C(=O)C=CC1=O~80	2-(hydroxymethyl)-6-methylpyridin-3-ol~CC1=NC(CO)=C(O)C=C1~153	isopropyl cyanoacrylate~C=C(C#N)C(=O)OC(C)C	aza-6-spiro(3,4)octane-dione-5,7~O=C1CC2(CCC2)C(=O)N1~127	N,N-dimethylfuran-2-carboxamide~CN(C)C(=O)C1=CC=CO1	N-ethyl-2-methylmaleimide~CCN1C(=O)C=C(C)C1=O	5-amino-2-methoxyphenol~COC1=C(O)C=C(N)C=C1~126	2,6-dimethoxypyridine~COC1=CC=CC(OC)=N1~~179	propyl 2-cyanoacrylate~C=C(C#N)C(=O)OCCC	1,3-cyclopentanedicarboximide~O=C1NC(=O)C2CCC1C2
C7H9NOS	5-acetyl-2,4-dimethylthiazole~CC(=O)C1=C(C)N=C(C)S1~~229	N,N-dimethylthiophene-2-carboxamide~CN(C)C(=O)C1=CC=CS1	1-(2-thienyl)-1-ethanone o-methyloxime~CON=C(C)C1=CC=CS1
C7H9NS	4-(methylthio)aniline~CSC1=CC=C(N)C=C1~157~272	3-(methylthio)aniline~CSC1=CC=CC(N)=C1~~164	2-(methylthio)aniline~CSC1=CC=CC=C1N~215~234
C7H9P	methylphenylphosphine~CPC1=CC=CC=C1
C7HN	2,4,6-heptatriynenitrile~C#CC#CC#CC#N
C7O2	hepta-1,2,3,4,5,6-hexaene-1,7-dione~O=C=C=C=C=C=C=C=O
C8Cl2H14	1,4-bis(chloromethyl)cyclohexane~ClCC1CCC(CCl)CC1	2,5-dichloro-2,5-dimethyl-hex-3-ene~CC(C)(Cl)C=CC(C)(C)Cl
C8Cl2H16	2,5-dichloro-2,5-dimethylhexane~CC(C)(Cl)CCC(C)(C)Cl~63	1,8-dichlorooctane~ClCCCCCCCCCl~-8~246	1,1-dichlorooctane~CCCCCCCC(Cl)Cl	2,3-dichlorooctane~CCCCCC(Cl)C(C)Cl
C8Cl2H6	dwuchlorostyren~ClC=C(Cl)C1=CC=CC=C1	2,5-dichlorostyrene~C=CC1=C(Cl)C=CC(Cl)=C1~8	3,4-dichlorostyrene~C=CC1=CC(Cl)=C(Cl)C=C1~166	2,4-dichlorostyrene~C=CC1=C(Cl)C=C(Cl)C=C1	2,6-dichlorostyrene~C=CC1=C(Cl)C=CC=C1Cl~89	2,3-dichlorostyrene~C=CC1=CC=CC(Cl)=C1Cl	1,4-dichlorocubane~ClC12C3C4C1C1C2C3C41Cl	1,3-dichloro-5-vinylbenzene~C=CC1=CC(Cl)=CC(Cl)=C1
C8Cl2H8	1,4-bis(chloromethyl)benzene~ClCC1=CC=C(CCl)C=C1~100~257	1,3-bis(chloromethyl)benzene~ClCC1=CC=CC(CCl)=C1~34~252	1,2-bis(chloromethyl)benzene~ClCC1=CC=CC=C1CCl~55~240	2,5-dichloro-p-xylene~CC1=CC(Cl)=C(C)C=C1Cl~71~222	1-(dichloromethyl)-4-methylbenzene~CC1=CC=C(C(Cl)Cl)C=C1	1,2-dichloro-3-ethylbenzene~CCC1=CC=CC(Cl)=C1Cl	(1,2-dichloroethyl)benzene~ClCC(Cl)C1=CC=CC=C1~~234	ethyldichlorobenzene~ClC(Cl)CC1=CC=CC=C1	3-chloro-4-methylbenzyl chloride~CC1=C(Cl)C=C(CCl)C=C1	3,4-dichloroethylbenzene~CCC1=CC(Cl)=C(Cl)C=C1	2,3-dichloro-1,4-dimethylbenzene~CC1=C(Cl)C(Cl)=C(C)C=C1	2,5-dichloroethylbenzene~CCC1=C(Cl)C=CC(Cl)=C1	2,6-dichloroethylbenzene~CCC1=C(Cl)C=CC=C1Cl	1,5-dichloro-2,4-dimethylbenzene~CC1=CC(C)=C(Cl)C=C1Cl
C8ClFH16	8-fluorooctyl chloride~FCCCCCCCCCl
C8ClH10N	4-chloro-2,5-dimethylbenzenamine~CC1=CC(N)=C(C)C=C1Cl~92	4-chlorophenethylamine~NCCC1=CC=C(Cl)C=C1	1-(2-chlorophenyl)-N-methyl-methanamine~CNCC1=CC=CC=C1Cl	2-(2-chlorophenyl)ethylamine~NCCC1=CC=CC=C1Cl~145	1-(4-chlorophenyl)-N-methyl-methanamine~CNCC1=CC=C(Cl)C=C1	2-(3-chlorophenyl)ethylamine~NCCC1=CC=CC(Cl)=C1	3-chloro-N,N-dimethylaniline~CN(C)C1=CC=CC(Cl)=C1~~232	3-chloro-4-methylbenzylamine~CC1=C(Cl)C=C(CN)C=C1	1-(4-chlorophenyl)ethanamine~CC(N)C1=CC=C(Cl)C=C1~140	3-chloro-N-methylbenzylamine~CNCC1=CC=CC(Cl)=C1	2-chloro-N,N-dimethylaniline~CN(C)C1=CC=CC=C1Cl~145~205	2-chloro-4,6-dimethylaniline~CC1=CC(C)=C(N)C(Cl)=C1~38	4-chloro-N,N-dimethylaniline~CN(C)C1=CC=C(Cl)C=C1~36~231	2-chloro-6-methylbenzylamine~CC1=C(CN)C(Cl)=CC=C1	4-(2-chloroethyl)aniline~NC1=CC=C(CCCl)C=C1~205
C8ClH11O	3-chloro-5,5-dimethylcyclohex-2-en-1-one~CC1(C)CC(=O)C=C(Cl)C1
C8ClH11Si	chlorodimethylphenylsilane~C[Si](C)(Cl)C1=CC=CC=C1~~194	(4-chlorophenyl)-dimethyl-silane~C[SiH](C)C1=CC=C(Cl)C=C1
C8ClH13	8-chloro-1-octyne~C#CCCCCCCCl	1-chloro-2-octyne~CCCCCC#CCCl
C8ClH13O	3-cyclopentylpropionyl chloride~O=C(Cl)CCC1CCCC1~~200
C8ClH15	chlorocyclooctane~ClC1CCCCCCC1	2-chloro-1-octene~C=C(Cl)CCCCCC
C8ClH15O	octanoyl chloride~CCCCCCCC(=O)Cl~-63~195	2-ethylhexanoyl chloride~CCCCC(CC)C(=O)Cl	4-chloro-3-propyloxane~CCCC1COCCC1Cl
C8ClH17	1-chlorooctane~CCCCCCCCCl~-58~183	2-chlorooctane~CCCCCCC(C)Cl~~172	3-(chloromethyl)heptane~CCCCC(CC)CCl~~171	4-chloro-2,4-dimethylhexane~CCC(C)(Cl)CC(C)C	2-chloro-2,5-dimethylhexane~CC(C)CCC(C)(C)Cl	5-chloro-2-methylheptane~CCC(Cl)CCC(C)C	1-chloro-5-methylheptane~CCC(C)CCCCCl	4-chlorooctane~CCCCC(Cl)CCC	3-chlorooctane~CCCCCC(Cl)CC	1-chloro-3-methylheptane~CCCCC(C)CCCl	1-chloro-3,4-dimethylhexane~CCC(C)C(C)CCCl~~175	1-chloro-4,5-dimethylhexane~CC(C)C(C)CCCCl	1-chloro-3,5-dimethylhexane~CC(C)CC(C)CCCl	2-chloro-2,4,4-trimethylpentane~CC(C)(C)CC(C)(C)Cl~-26~150	3-chloro-3-methylheptane~CCCCC(C)(Cl)CC	2-chloro-2-methylheptane~CCCCCC(C)(C)Cl
C8ClH17O	8-chloro-1-octanol~OCCCCCCCCCl	4-chlorooctan-1-ol~CCCCC(Cl)CCCO
C8ClH18P	di-tert-butylchlorophosphine~CC(C)(C)P(Cl)C(C)(C)C
C8ClH19Si	dimethylthexylsilyl chloride~CC(C)C(C)(C)[Si](C)(C)Cl	chloro-hexyl-dimethylsilane~CCCCCC[Si](C)(C)Cl
C8ClH5	1-chloro-4-ethynylbenzene~C#CC1=CC=C(Cl)C=C1~45	1-chloro-3-ethynylbenzene~C#CC1=CC=CC(Cl)=C1	(chloroethynyl)benzene~ClC#CC1=CC=CC=C1	1-chloro-2-ethynylbenzene~C#CC1=CC=CC=C1Cl
C8ClH6N	4-chlorobenzyl cyanide~N#CCC1=CC=C(Cl)C=C1~29~265	2-(chloromethyl)benzonitrile~N#CC1=CC=CC=C1CCl~61~252	2-chlorobenzyl cyanide~N#CCC1=CC=CC=C1Cl~24~251	3-chlorobenzyl cyanide~N#CCC1=CC=CC(Cl)=C1~12~261	4-(chloromethyl)benzonitrile~N#CC1=CC=C(CCl)C=C1~80	5-chloroindole~ClC1=CC=C2NC=CC2=C1~70	3-(chloromethyl)benzonitrile~N#CC1=CC(CCl)=CC=C1~68~259	2-chloro-6-methylbenzonitrile~CC1=C(C#N)C(Cl)=CC=C1~84	6-chloroindole~ClC1=CC=C2C=CNC2=C1~90	4-chloroindole~ClC1=C2C=CNC2=CC=C1	4-chloro-2-methylbenzonitrile~CC1=C(C#N)C=CC(Cl)=C1	5-chloro-2-methylbenzonitrile~CC1=C(C#N)C=C(Cl)C=C1	3-chloro-2-methylbenzonitrile~CC1=C(Cl)C=CC=C1C#N~22	3-chloro-4-methylbenzonitrile~CC1=C(Cl)C=C(C#N)C=C1	7-chloroindole~ClC1=C2NC=CC2=CC=C1~56
C8ClH7	2-chlorostyrene~C=CC1=CC=CC=C1Cl~-63~189	4-chlorostyrene~C=CC1=CC=C(Cl)C=C1~16~191	3-chlorostyrene~C=CC1=CC=CC(Cl)=C1~~189	chlorostyrene~ClC=CC1=CC=CC=C1
C8ClH7O	2-chloroacetophenone~O=C(CCl)C1=CC=CC=C1~56~247	2-chloro-6-methylbenzaldehyde~CC1=C(C=O)C(Cl)=CC=C1~37	4'-chloroacetophenone~CC(=O)C1=CC=C(Cl)C=C1~18~237	3'-chloroacetophenone~CC(=O)C1=CC=CC(Cl)=C1~~244	2'-chloroacetophenone~CC(=O)C1=CC=CC=C1Cl~26~252	2-(3-chlorophenyl)oxirane~ClC1=CC(C2CO2)=CC=C1	o-toluoyl chloride~CC1=CC=CC=C1C(=O)Cl~160~214	4-methylbenzoyl chloride~CC1=CC=C(C(=O)Cl)C=C1~-2~226	3-methylbenzoyl chloride~CC1=CC(C(=O)Cl)=CC=C1~-23~220	phenylacetyl chloride~O=C(Cl)CC1=CC=CC=C1~265
C8ClH8N	N-methyl-o-chlorobenzylidenimine~CN=CC1=CC=CC=C1Cl	4-chlorophenylaziridine~ClC1=CC=C(N2CC2)C=C1
C8ClH9	4-methylbenzyl chloride~CC1=CC=C(CCl)C=C1~5~201	(2-chloroethyl)benzene~ClCCC1=CC=CC=C1~172~198	2-methylbenzyl chloride~CC1=CC=CC=C1CCl~97~202	(1-chloroethyl)benzene~CC(Cl)C1=CC=CC=C1~46	3-methylbenzyl chloride~CC1=CC(CCl)=CC=C1~48~196	1-chloro-3,5-dimethylbenzene~CC1=CC(C)=CC(Cl)=C1	2-chloro-1,4-dimethylbenzene~CC1=CC(Cl)=C(C)C=C1~1~185	1-chloro-2,3-dimethylbenzene~CC1=C(C)C(Cl)=CC=C1~~188	2-chloro-1,3-dimethylbenzene~CC1=CC=CC(C)=C1Cl~-35~186	4-chloro-o-xylene~CC1=C(C)C=C(Cl)C=C1~-6~190	1-chloro-2,4-dimethylbenzene~CC1=CC(C)=C(Cl)C=C1	1-chloro-2-ethylbenzene~CCC1=CC=CC=C1Cl~-83~177	1-chloro-3-ethylbenzene~CCC1=CC=CC(Cl)=C1~-55~180	1-chloro-4-ethylbenzene~CCC1=CC=C(Cl)C=C1~-62~184
C8ClH9O	4-chloro-3,5-dimethylphenol~CC1=CC(O)=CC(C)=C1Cl~115~246	chlorophenetole~ClCCOC1=CC=CC=C1~28~218	4-methoxybenzyl chloride~COC1=CC=C(CCl)C=C1~24~262	1-(4-chlorophenyl)ethanol~CC(O)C1=CC=C(Cl)C=C1	1-(2-chlorophenyl)ethanol~CC(O)C1=CC=CC=C1Cl	3-methoxybenzyl chloride~COC1=CC=CC(CCl)=C1~39	benzyl chloromethyl ether~ClCOCC1=CC=CC=C1	2-chloro-1-phenylethanol~OC(CCl)C1=CC=CC=C1	2-chloro-4,5-dimethylphenol~CC1=CC(O)=C(Cl)C=C1C~72	2-(3-chlorophenyl)ethanol~OCCC1=CC=CC(Cl)=C1	2-(2-chlorophenyl)ethanol~OCCC1=CC=CC=C1Cl	2-chlorophenetole~CCOC1=CC=CC=C1Cl~191~210	4-chlorophenetole~CCOC1=CC=C(Cl)C=C1~17~212	2-(4-chlorophenyl)ethanol~OCCC1=CC=C(Cl)C=C1~~259	3-chloro-2-methylanisole~COC1=CC=CC(Cl)=C1C~-3~214	2-methoxybenzyl chloride~COC1=CC=CC=C1CCl~30	3-chlorophenetole~CCOC1=CC=CC(Cl)=C1~~207	4-chloro-2-methylanisole~COC1=C(C)C=C(Cl)C=C1~36~211	3-chloro-4-methylbenzyl alcohol~CC1=C(Cl)C=C(CO)C=C1~29	4-chloro-3-methylanisole~COC1=CC(C)=C(Cl)C=C1	2-chloro-4-ethylphenol~CCC1=CC(Cl)=C(O)C=C1	4-chloro-2,6-dimethylphenol~CC1=CC(Cl)=CC(C)=C1O~83	2-chloro-3,5-dimethylphenol~CC1=CC(C)=C(Cl)C(O)=C1~116	3-chloro-4-methoxytoluene~COC1=C(Cl)C=C(C)C=C1	2-chloro-3,4-dimethylphenol~CC1=C(C)C(Cl)=C(O)C=C1	4-chloro-2,5-xylenol~CC1=CC(O)=C(C)C=C1Cl~74
C8ClH9S	2-chloroethyl phenyl sulfide~ClCCSC1=CC=CC=C1	4-chloro-2,5-dimethylbenzenethiol~CC1=CC(S)=C(C)C=C1Cl~92
C8F2H16	1,1-difluorooctane~CCCCCCCC(F)F
C8FH10N	1-(4-fluorophenyl)ethanamine~CC(N)C1=CC=C(F)C=C1	4-fluorophenethylamine~NCCC1=CC=C(F)C=C1	2-fluorophenethylamine~NCCC1=CC=CC=C1F	3-fluorophenethylamine~NCCC1=CC=CC(F)=C1	4-fluoro-N,N-dimethylaniline~CN(C)C1=CC=C(F)C=C1
C8FH15O	octanoyl fluoride~CCCCCCCC(=O)F
C8FH17	1-fluorooctane~CCCCCCCCF~-64~146
C8FH17O	8-fluorooctan-1-ol~OCCCCCCCCF	1-fluoro-2-octanol~CCCCCCC(O)CF
C8FH18P	bis(tert-butyl)fluorophosphine~CC(C)(C)P(F)C(C)(C)C
C8FH5	3-fluorophenylacetylene~C#CC1=CC=CC(F)=C1	1-ethynyl-4-fluorobenzene~C#CC1=CC=C(F)C=C1~26	1-ethynyl-2-fluorobenzene~C#CC1=CC=CC=C1F
C8FH6N	7-fluoro-1H-indole~FC1=C2NC=CC2=CC=C1~62	4-fluoro-2-methylbenzonitrile~CC1=C(C#N)C=CC(F)=C1~72	4-fluoro-3-methylbenzonitrile~CC1=C(F)C=CC(C#N)=C1~55	5-fluoroindole~FC1=CC=C2NC=CC2=C1~46	4-fluorophenylacetonitrile~N#CCC1=CC=C(F)C=C1~86~228	3-fluorophenylacetonitrile~N#CCC1=CC=CC(F)=C1	2-fluorobenzyl cyanide~N#CCC1=CC=CC=C1F~~232	4-fluoroindole~FC1=C2C=CNC2=CC=C1	6-fluoroindole~FC1=CC=C2C=CNC2=C1~76	5-fluoro-2-methylbenzonitrile~CC1=C(C#N)C=C(F)C=C1~43
C8FH7	4-fluorostyrene~C=CC1=CC=C(F)C=C1~-34	2-fluorostyrene~C=CC1=CC=CC=C1F	3-fluorostyrene~C=CC1=CC=CC(F)=C1
C8FH7O	4'-fluoroacetophenone~CC(=O)C1=CC=C(F)C=C1~-45~196	2'-fluoroacetophenone~CC(=O)C1=CC=CC=C1F	2-fluoro-1-phenylethanone~O=C(CF)C1=CC=CC=C1~29	3'-fluoroacetophenone~CC(=O)C1=CC=CC(F)=C1~-3~81	4-fluoro-3-methylbenzaldehyde~CC1=C(F)C=CC(C=O)=C1	3-fluoro-2-methylbenzaldehyde~CC1=C(F)C=CC=C1C=O	3-fluoro-4-methylbenzaldehyde~CC1=C(F)C=C(C=O)C=C1
C8FH8N	6-fluoroindoline~FC1=CC2=C(C=C1)CCN2	4-fluorophenylaziridine~FC1=CC=C(N2CC2)C=C1
C8FH9	3-fluoro-o-xylene~CC1=C(C)C(F)=CC=C1~~150	4-fluoro-o-xylene~CC1=C(C)C=C(F)C=C1~~144	2-fluoro-m-xylene~CC1=CC=CC(C)=C1F~~166	1-ethyl-4-fluorobenzene~CCC1=CC=C(F)C=C1~~141	5-fluoro-m-xylene~CC1=CC(C)=CC(F)=C1
C8FH9O	1-(4-fluorophenyl)ethanol~CC(O)C1=CC=C(F)C=C1~9	4-fluorophenethyl alcohol~OCCC1=CC=C(F)C=C1	1-(3-fluorophenyl)ethanol~CC(O)C1=CC=CC(F)=C1	3-fluorophenetole~CCOC1=CC=CC(F)=C1~-27~172	4-fluorophenetole~CCOC1=CC=C(F)C=C1~-8~173	2-fluorophenethyl alcohol~OCCC1=CC=CC=C1F	1-(2-fluorophenyl)ethanol~CC(O)C1=CC=CC=C1F	2-fluorophenetole~CCOC1=CC=CC=C1F~-17~171	4-fluoro-2-methylanisole~COC1=C(C)C=C(F)C=C1	2-(3-fluorophenyl)ethanol~OCCC1=CC=CC(F)=C1	4-fluoro-3-methylanisole~COC1=CC(C)=C(F)C=C1~~174	2-fluoro-4-methylanisole~COC1=C(F)C=C(C)C=C1	2-fluoroethoxybenzene~FCCOC1=CC=CC=C1
C8H10	ethylbenzene~CCC1=CC=CC=C1~-95~136	p-xylene~CC1=CC=C(C)C=C1~13~138	m-xylene~CC1=CC=CC(C)=C1~-48~139	o-xylene~CC1=CC=CC=C1C~-25~144	6,6-dimethylfulvene~CC(C)=C1C=CC=C1~1~155	2-methylene-5-norbornene~C=C1CC2C=CC1C2~~116	1-ethynylcyclohexene~C#CC1=CCCCC1~~146	1,3,5,7-octatetraene~C=CC=CC=CC=C~50~127	1,3a,4,6a-tetrahydropentalene~C1=CC2CC=CC2C1	7-methylcycloheptatriene~CC1C=CC=CC=C1	1,2-divinylcyclobutene~C=CC1=C(C=C)CC1	4,5-dimethylidenecyclohexene~C=C1CC=CCC1=C	1,3,6-cyclooctatriene~C1=CCC=CCC=C1~-3	2,6-octadiyne~CC#CCCC#CC	octa-1,2,6,7-teraene~C=C=CCCC=C=C	2,3-divinylbutadiene~C=CC(=C)C(=C)C=C	2,5-dimethylhexa-1,5-dien-3-yne~C=C(C)C#CC(=C)C	3,5-octadiyne~CCC#CC#CCC~~164	1,3a,6,6a-tetrahydropentalene~C1=CC2C=CCC2C1	cyclooct-1-en-5-yne~C1#CCCC=CCC1	3-cycloprop-2-en-1-yl-1,3-dimethylcyclopropene~CC1=CC1(C)C1C=C1	1,7-octadiyne~C#CCCCCC#C~~136	1-cycloocten-3-yne~C1#CCCCCC=C1	cycloocta-1,3,5-triene~C1=CC=CCCC=C1~-86~144
C8H10N2	5H-5-methyl-6,7-dihydrocyclopentapyrazine~CC1CCC2=NC=CN=C21~122	1,4-cyclohexanedicarbonitrile~N#CC1CCC(C#N)CC1~141	5,6,7,8-tetrahydroquinoxaline~C1=CN=C2CCCCC2=N1~~110	1,2,3,4-tetrahydroquinoxaline~C1=CC=C2NCCNC2=C1~99~289	ethanal phenylhydrazone~CC=NNC1=CC=CC=C1~100
C8H10N4O2	Caffeine~CN1C=NC2=C1C(=O)N(C)C(=O)N2C~236
C8H10O	2,4-dimethylphenol~CC1=CC(C)=C(O)C=C1~25~211	4-methylbenzyl alcohol~CC1=CC=C(CO)C=C1~59~217	2,6-dimethylphenol~CC1=CC=CC(C)=C1O~45~201	2,5-dimethylphenol~CC1=CC(O)=C(C)C=C1~75~211	3,5-dimethylphenol~CC1=CC(C)=CC(O)=C1~63~222	2,3-dimethylphenol~CC1=C(C)C(O)=CC=C1~73~217	3,4-dimethylphenol~CC1=C(C)C=C(O)C=C1~65~227	1-phenylethanol~CC(O)C1=CC=CC=C1~15~205	2-methylbenzyl alcohol~CC1=CC=CC=C1CO~38~224	3-methylbenzyl alcohol~CC1=CC(CO)=CC=C1~-20~216	2-phenylethanol~OCCC1=CC=CC=C1~-19~220	4-methylanisole~COC1=CC=C(C)C=C1~-32~175	3-methylanisole~COC1=CC=CC(C)=C1~-55~177	4-ethylphenol~CCC1=CC=C(O)C=C1~45~218	2-ethylphenol~CCC1=CC=CC=C1O~18~204	benzyl methyl ether~COCC1=CC=CC=C1~-53~175	phenetole~CCOC1=CC=CC=C1~-30~170	2-methylanisole~COC1=CC=CC=C1C~-34~173	3-ethylphenol~CCC1=CC=CC(O)=C1~0~218	5-norbornene-2-carboxaldehyde~O=CC1CC2C=CC1C2	3-methylene-2-norbornanone~C=C1C(=O)C2CCC1C2	7-methoxycycloheptatriene~COC1C=CC=CC=C1	2-methylcyclohepta-3,5-dien-1-one~CC1C=CC=CCC1=O	octa-2,4,6-trienal~CC=CC=CC=CC=O
C8H10O2	2-phenoxyethanol~OCCOC1=CC=CC=C1~12~246	1,4-benzenedimethanol~OCC1=CC=C(CO)C=C1~118~119	3-methoxy-5-methylphenol~COC1=CC(C)=CC(O)=C1~136~259	styrene glycol~OCC(O)C1=CC=CC=C1~66~273	2-methoxy-4-methylphenol~COC1=C(O)C=CC(C)=C1~6~217	tyrosol~OCCC1=CC=C(O)C=C1~90~310	4-methoxybenzyl alcohol~COC1=CC=C(CO)C=C1~17~254	1,4-dimethoxybenzene~COC1=CC=C(OC)C=C1~56~213	2,6-dimethylhydroquinone~CC1=CC(O)=CC(C)=C1O~152	5-norbornene-2-carboxylic acid~O=C(O)C1CC2C=CC1C2~34	2,3-dimethylhydroquinone~CC1=C(O)C=CC(O)=C1C	1,2-dimethoxybenzene~COC1=CC=CC=C1OC~22~206	1,3-dimethoxybenzene~COC1=CC=CC(OC)=C1~-35~216	1,2-benzenedimethanol~OCC1=CC=CC=C1CO~66	2-methoxybenzyl alcohol~COC1=CC=CC=C1CO~86~249	4,5-dimethylresorcinol~CC1=C(C)C(O)=CC(O)=C1~136~284	2-ethoxyphenol~CCOC1=CC=CC=C1O~29~217	4-ethoxyphenol~CCOC1=CC=C(O)C=C1~66~248	3-acetyl-2,5-dimethylfuran~CC(=O)C1=C(C)OC(C)=C1	4-(1-hydroxyethyl)phenol~CC(O)C1=CC=C(O)C=C1~132	4-ethylbenzene-1,2-diol~CCC1=CC(O)=C(O)C=C1~42	4-(2-furyl)butan-2-one~CC(=O)CCC1=CC=CO1~86~203	2-methoxy-5-methylphenol~COC1=C(O)C=C(C)C=C1~36~218	4-ethylresorcinol~CCC1=C(O)C=C(O)C=C1~98	2-hydroxyphenethyl alcohol~OCCC1=CC=CC=C1O	3-(2-hydroxyethyl)phenol~OCCC1=CC=CC(O)=C1	1-phenylethyl hydroperoxide~CC(OO)C1=CC=CC=C1	1,3-benzenedimethanol~OCC1=CC=CC(CO)=C1~57	3-methoxybenzyl alcohol~COC1=CC=CC(CO)=C1~30~252	2,5-dimethylresorcinol~CC1=CC(O)=C(C)C(O)=C1~163~278	3-ethoxyphenol~CCOC1=CC=CC(O)=C1~30~251	2-methoxy-6-methylphenol~COC1=CC=CC(C)=C1O~42	1,3,3a,4,6,6a-hexahydropentalene-2,5-dione~O=C1CC2CC(=O)CC2C1~83	2-methyl-5-propionylfuran~CCC(=O)C1=CC=C(C)O1	2,5-dimethylhydroquinone~CC1=CC(O)=C(C)C=C1O~214	dicyclopropylethanedione~O=C(C(=O)C1CC1)C1CC1	nortricyclyl formate~O=COC1C2CC3C(C2)C31	4,5-dimethylbenzene-1,2-diol~CC1=CC(O)=C(O)C=C1C	4,6-dimethylresorcinol~CC1=CC(C)=C(O)C=C1O~126~276
C8H10OS	4-methoxythioanisole~COC1=CC=C(SC)C=C1	4-methoxybenzyl mercaptan~COC1=CC=C(CS)C=C1~~92	2-(phenylthio)ethanol~OCCSC1=CC=CC=C1	3-methyl-4-(methylthio)phenol~CSC1=C(C)C=C(O)C=C1~57	2-methoxythioanisole~COC1=CC=CC=C1SC	3-acetyl-2,5-dimethylthiophene~CC(=O)C1=C(C)SC(C)=C1	4-(methylthio)benzyl alcohol~CSC1=CC=C(CO)C=C1~42	methoxymethyl phenyl sulfide~COCSC1=CC=CC=C1	2-(ethylthio)phenol~CCSC1=CC=CC=C1O~~210	cyclopropyl(2-thienyl)methanol~OC(C1=CC=CS1)C1CC1	2-methyl-1-thiophen-2-ylpropan-1-one~CC(C)C(=O)C1=CC=CS1	4-ethoxybenzenethiol~CCOC1=CC=C(S)C=C1~~234
C8H10S	benzyl methyl sulfide~CSCC1=CC=CC=C1~-30~214	methyl p-tolyl sulfide~CSC1=CC=C(C)C=C1	ethyl phenyl sulfide~CCSC1=CC=CC=C1~-35~207	2-ethylbenzenethiol~CCC1=CC=CC=C1S~~208	3-methylthioanisole~CSC1=CC=CC(C)=C1~84	2,4-dimethylbenzenethiol~CC1=CC(C)=C(S)C=C1~92~204	2,5-dimethylthiophenol~CC1=CC(S)=C(C)C=C1~~212	1-phenylethanethiol~CC(S)C1=CC=CC=C1~58	2,6-dimethylthiophenol~CC1=CC=CC(C)=C1S	3,5-dimethylthiophenol~CC1=CC(C)=CC(S)=C1	3,4-dimethylbenzenethiol~CC1=C(C)C=C(S)C=C1	2-phenylethanethiol~SCCC1=CC=CC=C1	(4-methylphenyl)methanethiol~CC1=CC=C(CS)C=C1~76	4-ethylthiophenol~CCC1=CC=C(S)C=C1~~208	2,3-dimethylbenzenethiol~CC1=C(C)C(S)=CC=C1~22	3-ethylbenzenethiol~CCC1=CC=CC(S)=C1
C8H10S2	1,4-benzenedimethanethiol~SCC1=CC=C(CS)C=C1~46	1,3-benzenedimethanethiol~SCC1=CC=CC(CS)=C1	benzyl methyl disulfide~CSSCC1=CC=CC=C1	ethyl phenyl disulfide~CCSSC1=CC=CC=C1
C8H11N	phenethylamine~NCCC1=CC=CC=C1~0~204	1-phenylethanamine~CC(N)C1=CC=CC=C1~32~193	N,N-dimethylaniline~CN(C)C1=CC=CC=C1~2~193	2,4-dimethylaniline~CC1=CC(C)=C(N)C=C1~-13~215	2,6-dimethylaniline~CC1=CC=CC(C)=C1N~11~211	2,5-dimethylaniline~CC1=CC(N)=C(C)C=C1~6~214	3,4-dimethylaniline~CC1=C(C)C=C(N)C=C1~49~228	N-methylbenzylamine~CNCC1=CC=CC=C1~60~180	5-ethyl-2-methylpyridine~CCC1=CN=C(C)C=C1~-71~178	N-methyl-m-toluidine~CNC1=CC=CC(C)=C1~123~206	2,4,6-trimethylpyridine~CC1=CC(C)=NC(C)=C1~-44~170	N-methyl-o-toluidine~CNC1=CC=CC=C1C~150~208	N-ethylaniline~CCNC1=CC=CC=C1~-63~204	2,3-dimethylaniline~CC1=C(C)C(N)=CC=C1~3~223	3,5-dimethylaniline~CC1=CC(C)=CC(N)=C1~10~217	1-cyclohexene-1-acetonitrile~N#CCC1=CCCCC1~226	6-(dimethylamino)fulvene~CN(C)C=C1C=CC=C1	2-methylbenzylamine~CC1=CC=CC=C1CN~-30~206	3-methylbenzylamine~CC1=CC(CN)=CC=C1~201~204	4-methylbenzylamine~CC1=CC=C(CN)C=C1~12~195	3-ethyl-4-methylpyridine~CCC1=C(C)C=CN=C1~~198	2-norbornanecarbonitrile~N#CC1CC2CCC1C2~44	2-ethylaniline~CCC1=CC=CC=C1N~-47~213	3-ethylaniline~CCC1=CC=CC(N)=C1~-64~214	4-ethylaniline~CCC1=CC=C(N)C=C1~-5~217	2-propylpyridine~CCCC1=CC=CC=N1~1~170	N-methyl-p-toluidine~CNC1=CC=C(C)C=C1~128~215	2-isopropylpyridine~CC(C)C1=CC=CC=N1~-141~160	cyclohexylideneacetonitrile~N#CC=C1CCCCC1	2,3,6-trimethylpyridine~CC1=NC(C)=C(C)C=C1~144~170	4-propylpyridine~CCCC1=CC=NC=C1~131~189	3-propan-2-ylpyridine~CC(C)C1=CC=CN=C1~-46	2,4,5-trimethylpyridine~CC1=CC(C)=C(C)C=N1~~188	2-ethyl-6-methylpyridine~CCC1=CC=CC(C)=N1~~160	4-ethyl-3-methyl-pyridine~CCC1=C(C)C=NC=C1~~192	4-ethyl-2-methyl-pyridine~CCC1=CC(C)=NC=C1~~180	4-isopropylpyridine~CC(C)C1=CC=NC=C1~-55~182	2,3,5-trimethylpyridine~CC1=CC(C)=C(C)N=C1~183~184	2,3,4-trimethylpyridine~CC1=NC=CC(C)=C1C~~192	oct-2-ynenitrile~CCCCCC#CC#N	3-propylpyridine~CCCC1=CC=CN=C1~163	1-but-3-en-1-ynylpyrrolidine~C=CC#CN1CCCC1	2-ethyl-5-methylpyridine~CCC1=NC=C(C)C=C1~~174	4-methyl-3-cyclohexene-1-carbonitrile~CC1=CCC(C#N)CC1	2-ethyl-4-methyl-pyridine~CCC1=NC=CC(C)=C1
C8H11NO	2-amino-1-phenylethanol~NCC(O)C1=CC=CC=C1~56~160	tyramine~NCCC1=CC=C(O)C=C1~164	4-amino-α-methylbenzenemethanol~CC(O)C1=CC=C(N)C=C1~60	2-methoxy-5-methylaniline~COC1=C(N)C=C(C)C=C1~53~235	2-phenylglycinol~NC(CO)C1=CC=CC=C1~72	2-anilinoethanol~OCCNC1=CC=CC=C1~11~280	2-(4-aminophenyl)ethanol~NC1=CC=C(CCO)C=C1~108	4-methoxy-2-methylaniline~COC1=CC(C)=C(N)C=C1~30~248	p-phenetidine~CCOC1=CC=C(N)C=C1~5~254	metyridine~COCCC1=CC=CC=N1~~203	4-methoxybenzylamine~COC1=CC=C(CN)C=C1~181~236	5-norbornene-2-carboxamide~NC(=O)C1CC2C=CC1C2~166	1-(3-aminophenyl)ethanol~CC(O)C1=CC=CC(N)=C1~64	3-methoxy-4-methylaniline~COC1=C(C)C=CC(N)=C1~56~251	o-phenetidine~CCOC1=CC=CC=C1N~-21~233	4-(dimethylamino)phenol~CN(C)C1=CC=C(O)C=C1~77	3-dimethylaminophenol~CN(C)C1=CC=CC(O)=C1~86~266	2-aminophenethyl alcohol~NC1=CC=CC=C1CCO~142	3-acetyl-2,4-dimethylpyrrole~CC(=O)C1=C(C)NC=C1C~139	2-phenoxyethylamine~NCCOC1=CC=CC=C1	3-methoxybenzylamine~COC1=CC=CC(CN)=C1	4-methoxy-N-methylaniline~CNC1=CC=C(OC)C=C1~37	2-pyridinepropanol~OCCCC1=CC=CC=N1~34~260	2-methoxybenzylamine~COC1=CC=CC=C1CN~60~228	2-amino-4,5-dimethylphenol~CC1=CC(N)=C(O)C=C1C~174	3-pyridinepropanol~OCCCC1=CC=CN=C1~~284	4-methoxy-3-methylaniline~COC1=C(C)C=C(N)C=C1~92	2-methoxy-6-methylaniline~COC1=CC=CC(C)=C1N	4-pyridinepropanol~OCCCC1=CC=NC=C1~37~289	5-methoxy-2-methylaniline~COC1=CC(N)=C(C)C=C1~47~253	N-(4-ethylphenyl)hydroxylamine~CCC1=CC=C(NO)C=C1	3-(ethylamino)phenol~CCNC1=CC=CC(O)=C1~62	3-methyl-3-(2-cyanoethoxy)-1-butyne~C#CC(C)(C)OCCC#N	2-amino-4,6-dimethylphenol~CC1=CC(C)=C(O)C(N)=C1~130	(2-methylamino-phenyl)-methanol~CNC1=CC=CC=C1CO	m-phenetidine~CCOC1=CC=CC(N)=C1~204~248	1-propyl-2(1H)-pyridinone~CCCN1C=CC=CC1=O	2-dimethylaminophenol~CN(C)C1=CC=CC=C1O~95	4-(1-aminoethyl)phenol~CC(N)C1=CC=C(O)C=C1	2-amino-3,4-dimethylphenol~CC1=C(C)C(N)=C(O)C=C1~126	4-(2-methoxyethyl)pyridine~COCCC1=CC=NC=C1
C8H11NO2	Dopamine~NCCC1=CC(O)=C(O)C=C1~128~227
C8H11NS	2-isothiocyanatonorbornane~S=C=NC1CC2CCC1C2	3-(ethylthio)aniline~CCSC1=CC=CC(N)=C1	4-(dimethylamino)thiophenol~CN(C)C1=CC=C(S)C=C1~32
C8H11P	dimethylphenylphosphine~CP(C)C1=CC=CC=C1~102
C8H12	vinylcyclohexene~C=CC1CC=CCC1~-109~130	1,2-divinylcyclobutane~C=CC1CCC1C=C	2-methyl-2-norbornene~CC1=CC2CCC1C2~38~118	1,3-diethenylcyclobutane~C=CC1CC(C=C)C1	1-ethenylcyclohexene~C=CC1=CCCCC1	bicyclobutylidene~C1CC(=C2CCC2)C1	2-methylenenorbornane~C=C1CC2CCC1C2	1,3-cyclooctadiene~C1=CCCCCC=C1~-1	3-cyclopentyl-1-propyne~C#CCC1CCCC1	1-cyclopropylethenylcyclopropane~C=C(C1CC1)C1CC1	1,2,3,3a,4,6a-hexahydropentalene~C1=CC2CCCC2C1	1,2-dimethylenecyclohexane~C=C1CCCCC1=C~~125	2-cyclopropylethenylcyclopropane~C(=CC1CC1)C1CC1	ethenylidenecyclohexane~C=C=C1CCCCC1	2,4,6-octatriene~CC=CC=CC=CC	1,4-dimethylidenecyclohexane~C=C1CCC(=C)CC1	ethynylcyclohexane~C#CC1CCCCC1~131	6-methyl-2-norbornene~CC1CC2C=CC1C2~~116	2-methyl-1-hepten-3-yne~C=C(C)C#CCCC	1-octen-3-yne~C=CC#CCCCC~~134	1,4-dimethylcyclohexa-1,3-diene~CC1=CC=C(C)CC1~~137	penta-2,3-dien-2-ylcyclopropane~CC=C=C(C)C1CC1	2,2,2-bicyclo-2-octene~C1=CC2CCC1CC2~114~138	2,5-dimethyl (e)-1,3,5-hexatriene~C=C(C)C=CC(=C)C	octa-1,3,7-triene~C=CC=CCCC=C~~120	cyclooctyne~C1#CCCCCCC1~-1~158	2,5-dimethylhexa-2,3,4-triene~CC(C)=C=C=C(C)C	4-ethylhex-3-en-1-yne~C#CC=C(CC)CC	1,2,3-trimethylcyclopentadiene~CC1=CCC(C)=C1C	1,5-dimethyl-1,4-cyclohexadiene~CC1=CCC=C(C)C1	1,2-dimethyl-1,4-cyclohexadiene~CC1=C(C)CC=CC1	1-ethyl-1,4-cyclohexadiene~CCC1=CCC=CC1	1-buta-1,2-dienyl-2-methyl-cyclopropane~CC=C=CC1CC1C	6-methyl-5-hepten-1-yne~C#CCCC=C(C)C	5-methylhepta-1,3,5-triene~C=CC=CC(C)=CC	1,3-dimethyldihydrobenzene~CC1=CCCC(C)=C1~~138	3-(2-propenyl)cyclopentene~C=CCC1C=CCC1	1-(2-propenyl)cyclopentene~C=CCC1=CCCC1	3-methylbuta-1,2-dienylcyclopropane~CC(C)=C=CC1CC1	3-ethynyl-1,1-dimethylcyclobutane~C#CC1CC(C)(C)C1	3-vinyl-1-cyclohexene~C=CC1C=CCCC1~~129	3-ethylidenecyclohexene~CC=C1C=CCCC1	6-methylhepta-1,3,5-triene~C=CC=CC=C(C)C	3-ethylhex-2-en-4-yne~CC#CC(=CC)CC	cycloocta-1,5-diene~C1=CCCC=CCC1~-69~149	1,5,5-trimethylcyclopentadiene~CC1=CC=CC1(C)C	3-(2-propylidene)-1-cyclopentene~CC(C)=C1C=CCC1	1-octen-4-yne~C=CCC#CCCC	3-octen-1-yne~C#CC=CCCCC	1,3-dimethylidenecyclohexane~C=C1CCCC(=C)C1	2,2-dimethyl-1,3,5-hexatriene~C=C=CC(C)(C)C=C	3-(2-propylidene)-1,4-pentadiene~C=CC(C=C)=C(C)C	1,5-dimethylcyclohexa-1,3-diene~CC1=CC=CC(C)C1	3-ethyl-1-methyl-1,3-cyclopentadiene~CCC1=CCC(C)=C1~~135	5-methylhepta-1,3,6-triene~C=CC=CC(C)C=C	cycloocta-1,4-diene~C1=CCCCC=CC1~-53~144
C8H12N2	betahistine~CNCCC1=CC=CC=N1~~114	N,N-dimethyl-p-phenylenediamine~CN(C)C1=CC=C(N)C=C1~53~264	m-xylylenediamine~NCC1=CC=CC(CN)=C1~14~247	phenelzine~NNCCC1=CC=CC=C1~~74	p-xylylenediamine~NCC1=CC=C(CN)C=C1~63	tetramethylpyrazine~CC1=NC(C)=C(C)N=C1C~85~193	tetramethylsuccinonitrile~CC(C)(C#N)C(C)(C)C#N~169	2-amino-3-ethyl-6-methylpyridine~CCC1=C(N)N=C(C)C=C1~48	N-methyl-2-pyridin-4-yl-ethanamine~CNCCC1=CC=NC=C1	mebanazine~CC(NN)C1=CC=CC=C1~170	2-(4-aminophenyl)ethylamine~NCCC1=CC=C(N)C=C1~62	octanedinitrile~N#CCCCCCCC#N~-4~185	(4-aminobenzyl)methylamine~CNCC1=CC=C(N)C=C1	2-amino-N,N-dimethylaniline~CN(C)C1=CC=CC=C1N~~218	3-(N,N-dimethylamino)aniline~CN(C)C1=CC=CC(N)=C1~-20~270	N-phenylethylenediamine~NCCNC1=CC=CC=C1~184~263	4,5-dimethylbenzene-1,2-diamine~CC1=CC(N)=C(N)C=C1C~128	1-benzyl-2-methylhydrazine~CNNCC1=CC=CC=C1	2-ethyl-3,5-dimethylpyrazine~CCC1=C(C)N=C(C)C=N1~65	2-isobutylpyrazine~CC(C)CC1=NC=CN=C1	2-isopropyl-5-methylpyrazine~CC1=NC=C(C(C)C)N=C1	2-methyl-3-propylpyrazine~CCCC1=NC=CN=C1C~~189	N-ethylbenzene-1,2-diamine~CCNC1=CC=CC=C1N~186	5-ethyl-2,3-dimethylpyrazine~CCC1=NC(C)=C(C)N=C1	3,4-dimethylbenzene-1,2-diamine~CC1=C(C)C(N)=C(N)C=C1	1-ethyl-1-phenylhydrazine~CCN(N)C1=CC=CC=C1~~237	2-cyanoquinuclidine~N#CC1CC2CCN1CC2	2,3-diethylpyrazine~CCC1=NC=CN=C1CC~~181	quinuclidine-3-carbonitrile~N#CC1CN2CCC1CC2	2-ethyl-3,6-dimethylpyrazine~CCC1=C(C)N=CC(C)=N1~~180	2-methyl-6-propylpyrazine~CCCC1=CN=CC(C)=N1	4-cyanoquinuclidine~N#CC12CCN(CC1)CC2	n-pentylmalononitrile~CCCCCC(C#N)C#N	N-(cyclobutylideneamino)cyclobutanimine~C1CC(=NN=C2CCC2)C1	3-methyl-4,5,6,7-tetrahydro-2H-indazole~CC1=C2CCCCC2=NN1	2-isopropyl-3-methylpyrazine~CC1=NC=CN=C1C(C)C	2,5-diethylpyrazine~CCC1=CN=C(CC)C=N1~~188	2,6-diethylpyrazine~CCC1=CN=CC(CC)=N1	2-methyl-5-propylpyrazine~CCCC1=CN=C(C)C=N1	1-ethyl-2-phenylhydrazine~CCNNC1=CC=CC=C1
C8H12O	1,2-epoxy-4-vinylcyclohexane~C=CC1CCC2OC2C1~-100~169	2,4-octadienal~CCCC=CC=CC=O	1-acetyl-1-cyclohexene~CC(=O)C1=CCCCC1~73~202	5-norbornene-2-methanol~OCC1CC2C=CC1C2	1-ethynylcyclohexanol~C#CC1(O)CCCCC1~31~174	2-norbornyl ketone~O=CC1CC2CCC1C2	6-methyl-3-cyclohexene-1-carboxaldehyde~CC1CC=CCC1C=O~-39~118	2-(cyclohex-3-en-1-yl)oxirane~C1=CCC(C2CO2)CC1	3,3a,4,5,6,6a-hexahydro-2H-pentalen-1-one~O=C1CCC2CCCC12	4,4-dimethyl-2-cyclohexen-1-one~CC1(C)C=CC(=O)CC1	1-(2-methylcyclopenten-1-yl)ethanone~CC(=O)C1=C(C)CCC1~~190	2-butylfuran~CCCCC1=CC=CO1~~138	4-methylcyclohex-3-enecarbaldehyde~CC1=CCC(C=O)CC1	5,5-dimethylcyclohex-2-en-1-one~CC1(C)CC=CC(=O)C1	3,5-octadien-2-one~CCC=CC=CC(C)=O	3,5-dimethyl-2-cyclohexen-1-one~CC1=CC(=O)CC(C)C1~166~208	3,4,4-trimethyl-2-cyclopenten-1-one~CC1=CC(=O)CC1(C)C	6-methyl-3,5-heptadien-2-one~CC(=O)C=CC=C(C)C~~86	2,5-dihydro-3-methylanisole~COC1=CCC=C(C)C1	2-tert-butylfuran~CC(C)(C)C1=CC=CO1~~120	1-methylnorcamphor~CC12CCC(CC1=O)C2	1-cyclobutyl-1-ethynylethanol~C#CC(C)(O)C1CCC1	3-octyn-2-one~CCCCC#CC(C)=O	2-ethylidenecyclohexan-1-one~CC=C1CCCCC1=O	3-tert-butylfuran~CC(C)(C)C1=COC=C1	4-ethyl-2-hexynal~CCC(C#CC=O)CC	4-methyl-2-propylfuran~CCCC1=CC(C)=CO1~~144	3,5,5-trimethyl-2-cyclopenten-1-one~CC1=CC(=O)C(C)(C)C1	3,4,5-trimethyl-2-cyclopenten-1-one~CC1=CC(=O)C(C)C1C	2-octynal~CCCCCC#CC=O	ethynyloxycyclohexane~C#COC1CCCCC1	tetramethylfuran~CC1=C(C)C(C)=C(C)O1	3-methyl-6-hepten-1-yn-3-ol~C#CC(C)(O)CCC=C	2,2-dimethyl-4-hexyne-3-one~CC#CC(=O)C(C)(C)C	vinyl hexa-1,2-dien-3-yl ether~C=C=C(CCC)OC=C	1-methoxy-3-methylenecyclohexene~C=C1C=C(OC)CCC1	6-methyl-6-hepten-4-yn-2-ol~C=C(C)C#CCC(C)O	6-methyl-6-hepten-4-yn-3-ol~C=C(C)C#CC(O)CC	2-methoxy-1,3-cycloheptadiene~COC1=CCCCC=C1	3-methoxy-1-methyl-1,3-cyclohexadiene~COC1=CCCC(C)=C1	3,7-octadien-2-one~C=CCCC=CC(C)=O	cyclooct-2-en-1-one~O=C1C=CCCCCC1	3-cyclooctenone~O=C1CC=CCCCC1~~201	1-methoxy-3-methyl-cyclohexa-1,3-diene~COC1=CC(C)=CCC1
C8H12O2	4-vinylcyclohexene diepoxide~C1CC2OC2CC1C1CO1~-55~227	dimedone~CC1(C)CC(=O)CC(=O)C1~52	ethyl sorbate~CC=CC=CC(=O)OCC~96~196	2-prop-2-ynoxyoxane~C#CCOC1CCCCO1	1,2,5,6-diepoxycyclooctane~C1CC2OC2CCC2OC12	3,3-dimethyl-4-propan-2-ylidene-oxetan-2-one~CC(C)=C1OC(=O)C1(C)C~-18~170	2-norbornanecarboxylic acid~O=C(O)C1CC2CCC1C2~222	2,5-dimethyl-3,4-dihydropyran-2-carbaldehyde~CC1=COC(C)(C=O)CC1~-64	tetramethyl-1,3-cyclobutanedione~CC1(C)C(=O)C(C)(C)C1=O~112	1-cyclohexenyl acetate~CC(=O)OC1=CCCCC1~~180	methyl cyclohex-3-ene-1-carboxylate~COC(=O)C1CC=CCC1~~181	2-acetylcyclohexanone~CC(=O)C1CCCCC1=O~-11	1-hydroperoxy-1-vinylcyclohex-3-ene~C=CC1(OO)CC=CCC1	1-cyclohexenylacetic acid~O=C(O)CC1=CCCCC1~38	methyl cyclohexene-1-carboxylate~COC(=O)C1=CCCCC1~~191	3-ethoxy-2-cyclohexen-1-one~CCOC1=CC(=O)CCC1	allyl tiglate~C=CCOC(=O)C(C)=CC	3-prop-2-enylpentane-2,4-dione~C=CCC(C(C)=O)C(C)=O~~199	2-ethoxycyclohex-2-en-1-one~CCOC1=CCCCC1=O	2-octynoic acid~CCCCCC#CC(=O)O~4	6-methylcyclohex-3-ene-1-carboxylic acid~CC1CC=CCC1C(=O)O	1-norbornanecarboxylic acid~O=C(O)C12CCC(CC1)C2	exo-2-norbornyl formate~O=COC1CC2CCC1C2	3-ethyl-2-hydroxy-4-methyl-2-cyclopenten-1-one~CCC1=C(O)C(=O)CC1C	5-ethyl-2-hydroxy-3-methylcyclopent-2-en-1-one~CCC1CC(C)=C(O)C1=O	cyclopentyl acrylate~C=CC(=O)OC1CCCC1	methyl hept-2-ynoate~CCCCC#CC(=O)OC	4,6,6-trimethyl-5,6-dihydro-2H-pyran-2-one~CC1=CC(=O)OC(C)(C)C1~25	4,6,6-trimethyl-3H-pyran-2-one~CC1=CC(C)(C)OC(=O)C1	2-methoxy-3,5-dimethylcyclopent-2-en-1-one~COC1=C(C)CC(C)C1=O	3,4,4-trimethylcyclopentane-1,2-dione~CC1C(=O)C(=O)CC1(C)C~83	4,4-dimethyl-1,3-cyclohexanedione~CC1(C)CCC(=O)CC1=O	3-hydroxy-5,5-dimethylcyclohex-2-en-1-one~CC1(C)CC(=O)C=C(O)C1	5-tert-butyl-3H-furan-2-one~CC(C)(C)C1=CCC(=O)O1	7,8-dioxabicyclo(4,2,2)dec-9-ene~C1=CC2CCCCC1OO2	2-hydroxy-3-propyl-2-cyclopenten-1-one~CCCC1=C(O)C(=O)CC1~57	4-ethyl-2-hydroxy-3-methylcyclopent-2-en-1-one~CCC1CC(=O)C(O)=C1C	2,4-hexadienyl acetate~CC=CC=CCOC(C)=O	2-ethoxy-3-methylcyclopent-2-en-1-one~CCOC1=C(C)CCC1=O	2-acetyl-6-methyl-2,3-dihydropyran~CC(=O)C1CCC=C(C)O1~~179	1,5-cyclooctanedione~O=C1CCCC(=O)CCC1~67	1,4-cyclooctanedione~O=C1CCCCC(=O)CC1	methyl 4,4-dimethylpent-2-ynoate~COC(=O)C#CC(C)(C)C	7-octynoic acid~C#CCCCCCC(=O)O	3-methylene-2,6-heptanedione~C=C(CCC(C)=O)C(C)=O
C8H12OS	furfuryl isopropyl sulfide~CC(C)SCC1=CC=CO1	2-thioacetylcyclohexen-1-ol~CC(=S)C1CCCC=C1O	2-methyl-5-propan-2-yl-thiophen-3-one~CC(C)C1=CC(=O)C(C)S1	4-tert-butyl-2H-thiophen-5-one~CC(C)(C)C1=CCSC1=O	2-acetylcyclohexanethione~CC(=O)C1CCCCC1=S
C8H12OSi	dimethylphenylsilanol~C[Si](C)(O)C1=CC=CC=C1
C8H12S	2-tert-butylthiophene~CC(C)(C)C1=CC=CS1~-59~164	3-tert-butylthiophene~CC(C)(C)C1=CSC=C1~-55~169	1,3,3a,4,7,7a-hexahydro-2-benzothiophene~C1=CCC2CSCC2C1	2-butylthiophene~CCCCC1=CC=CS1~~179	2,3,4,5-tetramethylthiophene~CC1=C(C)C(C)=C(C)S1~~188	3-butylthiophene~CCCCC1=CSC=C1	3-ethyl-2,5-dimethyl-thiophene~CCC1=C(C)SC(C)=C1	2-methyl-5-propylthiophene~CCCC1=CC=C(C)S1	3,4-diethylthiophene~CCC1=CSC=C1CC~~186	2,5-diethylthiophene~CCC1=CC=C(CC)S1
C8H12S2	2,2,4,4-tetramethylcyclobutane-1,3-dithione~CC1(C)C(=S)C(C)(C)C1=S
C8H12Si	tetravinylsilane~C=C[Si](C=C)(C=C)C=C~~130	1-trimethylsilyl-1,4-pentadiyne~C#CCC#C[Si](C)(C)C
C8H13N	kryptopyrrole~CCC1=C(C)NC=C1C~0~197	2-cyclohexylacetonitrile~N#CCC1CCCCC1	1-ethynylcyclohexylamine~C#CC1(N)CCCCC1	2,3,4,5-tetramethyl-1H-pyrrole~CC1=C(C)C(C)=C(C)N1~111	1-butylpyrrole~CCCCN1C=CC=C1~-66~170	2,5-dimethyl-1-ethylpyrrole~CCN1C(C)=CC=C1C~~102	2,3-dimethyl-4-ethylpyrrole~CCC1=CNC(C)=C1C	cycloheptanecarbonitrile~N#CC1CCCCCC1	1-tert-butylpyrrole~CC(C)(C)N1C=CC=C1	2-tert-butyl-1H-pyrrole~CC(C)(C)C1=CC=CN1	N,N-diethylbut-1-en-3-yn-1-amine~C#CC=CN(CC)CC	2,5-diethyl-1H-pyrrole~CCC1=CC=C(CC)N1~188	3-ethyl-2,5-dimethyl-1H-pyrrole~CCC1=C(C)NC(C)=C1
C8H13NO	tropinone~CN1C2CCC1CC(=O)C2~43~227	1-vinylazepan-2-one~C=CN1CCCCCC1=O~34	N,N,5-trimethylfurfurylamine~CC1=CC=C(CN(C)C)O1	3-amino-5,5-dimethyl-2-cyclohexen-1-one~CC1(C)CC(=O)C=C(N)C1~167	2-propionyl-3,4,5,6-tetrahydropyridine~CCC(=O)C1=NCCCC1	4,5-dimethyl-2-isopropyloxazole~CC1=C(C)OC(C(C)C)=N1	2-oxooctanenitrile~CCCCCCC(=O)C#N	1-pyrrolidin-1-ylbut-2-en-1-one~CC=CC(=O)N1CCCC1	1-(2-methoxyethyl)pyridine~COCCN1C=CC=CC1
C8H13NS	4,5-dimethyl-2-propan-2-yl-1,3-thiazole~CC1=C(C)SC(C(C)C)=N1	cyclohexanemethyl isothiocyanate~S=C=NCC1CCCCC1	4,5-dimethyl-2-propylthiazole~CCCC1=NC(C)=C(C)S1
C8H13NSi	2-(trimethylsilyl)pyridine~C[Si](C)(C)C1=CC=CC=N1	4-(trimethylsilyl)pyridine~C[Si](C)(C)C1=CC=NC=C1
C8H13P	1-butylphosphole~CCCCP1C=CC=C1
C8H14	1,2,3,3a,4,5,6,6a-octahydropentalene~C1CC2CCCC2C1	endo-2-methylnorbornane~CC1CC2CCC1C2	allylcyclopentane~C=CCC1CCCC1~-111~127	2,5-dimethylhexa-1,5-diene~C=C(C)CCC(=C)C~-76~114	cyclooctene~C1=CCCCCCC1~219~146	2,6-octadiene~CC=CCCC=CC~-76~124	vinylcyclohexane~C=CC1CCCCC1~121~127	2,5-dimethyl-2,4-hexadiene~CC(C)=CC=C(C)C~14~135	1,2-dimethylcyclohexene~CC1=C(C)CCCC1~-84~137	3-octyne~CCC#CCCCC~-104~136	(2-methyl-1-methylenepropyl)cyclopropane~C=C(C(C)C)C1CC1~-126~117	4-methyl-1,3-heptadiene (c,t)~C=CC=C(C)CCC	5,5-dimethyl-1,3-hexadiene~C=CC=CC(C)(C)C	4,4-dimethyl-3-methylene-1-pentene~C=CC(=C)C(C)(C)C~104	1,4-endoethylenecyclohexane~C1CC2CCC1CC2~170	2-octyne~CC#CCCCCC~-61~138	4,4-dimethyl-1-cyclohexene~CC1(C)CC=CCC1~~121	methyl ethyl cyclopentene~CCC1=C(C)CCC1~~128	methylenecycloheptane~C=C1CCCCCC1~~136	3-methyl-1,5-heptadiene~C=CC(C)CC=CC~~111	2,3-dimethylhexa-2,4-diene~CC=CC(C)=C(C)C	1,4-dimethylcyclohexene~CC1=CCC(C)CC1	1,6-dimethylcyclohexene~CC1=CCCCC1C~~130	1-octyne~C#CCCCCCC~-79~126	1,6-octadiene~C=CCCCC=CC	2,3,3-trimethyl-1,4-pentadiene~C=CC(C)(C)C(=C)C	1,3-dimethyl cyclohexene~CC1=CC(C)CCC1~~126	1-propylcyclopentene~CCCC1=CCCC1~-100~163	6-methyl-1,5-heptadiene~C=CCCC=C(C)C~~119	6-methyl-2-heptyne~CC#CCCC(C)C	4-octyne~CCCC#CCCC~-103~134	1-methylcycloheptene~CC1=CCCCCC1~~136	1,4-octadiene~C=CCC=CCCC~~119	1-methyl-2-methylenecyclohexane~C=C1CCCCC1C	2,2-dimethylhex-3-yne~CCC#CC(C)(C)C	3,6-dimethylcyclohexene~CC1C=CC(C)CC1	2-methyl-1,5-heptadiene~C=C(C)CCC=CC	6-methyl-3-heptyne~CCC#CCC(C)C	3,5-dimethylcyclohexene~CC1C=CCC(C)C1	1,5,5-trimethylcyclopentene~CC1=CCCC1(C)C~-117~108	1-methyl-4-methylenecyclohexane~C=C1CCC(C)CC1~~123	ethylidenecyclohexane~CC=C1CCCCC1~55~137	octa-1,3-diene~C=CC=CCCCC~~130	1,2,3-trimethylcyclopentene~CC1=C(C)C(C)CC1~~122	1,1-dimethyl-2-propan-2-ylidene-cyclopropane~CC(C)=C1CC1(C)C	1-isopropylcyclopentene~CC(C)C1=CCCC1~~132	3,4-dimethylhexa-2,4-diene~CC=C(C)C(C)=CC~~104	1-methylnorbornane~CC12CCC(CC1)C2	4-methylhepta-1,4-diene~C=CCC(C)=CCC	2-cyclopropylethylcyclopropane~C1CC1CCC1CC1	5-methylhept-1-yne~C#CCCC(C)CC	1-ethylcyclohexene~CCC1=CCCCC1~-110~136	1,7-octadiene~C=CCCCCC=C~-70~117	3-propylcyclopentene~CCCC1C=CCC1~~126	(1-methylethylidene)cyclopentane~CC(C)=C1CCCC1~~136	3-ethylcyclohexene~CCC1C=CCCC1~~132	4-ethylcyclohexene~CCC1CC=CCC1	2,3-diethyl-1,3-butadiene~C=C(CC)C(=C)CC~~120	3-ethenyl-1,1-dimethyl-cyclobutane~C=CC1CC(C)(C)C1	1,1,2,2-tetramethyl-3-methylidene-cyclopropane~C=C1C(C)(C)C1(C)C	5,5-dimethylhex-2-yne~CC#CCC(C)(C)C	1-methyl-1-(1-methylcyclopropyl)cyclopropane~CC1(C2(C)CC2)CC1	2,4-dimethylhexa-2,4-diene~CC=C(C)C=C(C)C	3,4-dimethyl-1,5-hexadiene~C=CC(C)C(C)C=C~~102	5-methyl-3-heptyne~CCC#CC(C)CC	2,3,4-trimethyl-1,4-pentadiene~C=C(C)C(C)C(=C)C	3-ethyl-3-methyl-1-pentyne~C#CC(C)(CC)CC~~102	2,5-dimethyl-1,4-hexadiene~C=C(C)CC=C(C)C~~117	3,3-dimethylcyclohexene~CC1(C)C=CCCC1	2,5-dimethylhex-3-yne~CC(C)C#CC(C)C	3-isopropylcyclopentene~CC(C)C1C=CCC1~~122	pent-1-en-2-ylcyclopropane~C=C(CCC)C1CC1~-114~124	octa-2,4-diene~CC=CC=CCCC~~133	octa-2,3-diene~CC=C=CCCCC	3,4-octadiene~CCC=C=CCCC	3,3-dimethylhexa-1,5-diene~C=CCC(C)(C)C=C~~102	5-methylcycloheptene~CC1CCC=CCC1	3-methyl-1,4-heptadiene~C=CC(C)C=CCC~~105	3-ethylhexa-1,3-diene~C=CC(=CCC)CC	4-methyl-1,5-heptadiene~C=CCC(C)C=CC~~116	4-methylhepta-1,6-diene~C=CCC(C)CC=C~~109	4,5-dimethylcyclohexene~CC1CC=CCC1C
C8H14N2	1-piperidinepropanenitrile~N#CCCN1CCCCC1~-7	1-pyrrolidinebutanenitrile~N#CCCCN1CCCC1	2-(azepan-1-yl)acetonitrile~N#CCN1CCCCCC1	2-dimethylaminomethyl-1-methylpyrrole~CN(C)CC1=CC=CN1C	1-methyl-5-t-butylpyrazole~CN1N=CC=C1C(C)(C)C	1-methyl-3-t-butylpyrazole~CN1C=CC(C(C)(C)C)=N1	cyclohexylaminoacetonitrile~N#CCNC1CCCCC1~18	3,5-diethyl-4-methylpyrazole~CCC1=NNC(CC)=C1C	3-tert-butyl-5-methyl-1H-pyrazole~CC1=CC(C(C)(C)C)=NN1	1,3-diazaadamantane~C1C2CN3CC1CN(C2)C3	3,3,5,5-tetramethyl-4-methylidene-pyrazole~C=C1C(C)(C)N=NC1(C)C	N,N,2,5-tetramethylpyrrol-1-amine~CC1=CC=C(C)N1N(C)C
C8H14O	2-norbornanemethanol~OCC1CC2CCC1C2~~94	2-ethyl-2-hexenal~CCCC=C(C=O)CC~~175	cyclohexyl methyl ketone~CC(=O)C1CCCCC1~50~180	hazelnut ketone~CC=CC(=O)C(C)CC~~170	endo-2-methyl-2-norborneol~CC1(O)CC2CCC1C2	6-methyl-5-hepten-2-one~CC(=O)CCC=C(C)C~174	1,2-epoxycyclooctane~C1CCCC2OC2CC1~45~190	(6-methylcyclohex-3-en-1-yl)methanol~CC1CC=CCC1CO	2,2-dimethylcyclohexanone~CC1(C)CCCCC1=O~-20~172	4-methylenecyclohexanemethanol~C=C1CCC(CO)CC1	oct-2-enal~CCCCCC=CC=O	1-octyn-3-ol~C#CC(O)CCCCC	3,5-dimethylcyclohexanone~CC1CC(=O)CC(C)C1~~179	2,3,3a,4,5,6,7,7a-octahydro-1-benzofuran~C1CCC2OCCC2C1	2,6-dimethylcyclohexanone~CC1CCCC(C)C1=O~171~175	1,2-epoxy-7-octene~C=CCCCCC1CO1	3,5-dimethyl-1-hexyn-3-ol~C#CC(C)(O)CC(C)C~~148	3,3-dimethylcyclohexanone~CC1(C)CCCC(=O)C1~173~180	1-(3-cyclohexenyl)ethanol~CC(O)C1C=CCCC1	2,4,4-trimethylcyclopentanone~CC1CC(C)(C)CC1=O~-26~160	4,4-dimethylcyclohexanone~CC1(C)CCC(=O)CC1~39	3,4-dimethylcyclohexanone~CC1CCC(=O)CC1C~~187	cyclooctanone~O=C1CCCCCCC1~44~201	1-octen-3-one~C=CC(=O)CCCCC	4-ethylcyclohexanone~CCC1CCC(=O)CC1~88~193	2,2,5-trimethylcyclopentanone~CC1CCC(C)(C)C1=O	diallyl methyl carbinol~C=CCC(C)(O)CC=C~141~158	cyclohexyl vinyl ether~C=COC1CCCCC1~~148	1-allylcyclopentanol~C=CCC1(O)CCCC1	2,2,4-trimethylcyclopentanone~CC1CC(=O)C(C)(C)C1~-41~158	dimethallyl ether~C=C(C)COCC(=C)C~-58~134	1-acetyl-2-methylcyclopentane~CC(=O)C1CCCC1C	1-ethoxycyclohexene~CCOC1=CCCCC1~~48	octa-2,4-dien-1-ol~CCCC=CC=CCO	3-octen-2-one~CCCCC=CC(C)=O	2-ethylcyclohexanone~CCC1CCCCC1=O	4-octen-3-one~CCCC=CC(=O)CC~~172	cyclopentylacetone~CC(=O)CC1CCCC1	2,5-dimethylcyclohexanone~CC1CCC(C)C(=O)C1~~174	2-isopropyl cyclopentanone~CC(C)C1CCCC1=O	3-oxabicyclo(3,2,2)nonane~C1CC2CCC1COC2	6-methyl-3-hepten-2-one~CC(=O)C=CCC(C)C~~179	2-methylcycloheptanone~CC1CCCCCC1=O~~185	tert-butyl 1-methyl-2-propynyl ether~C#CC(C)OC(C)(C)C	5-methylhept-4-en-3-one~CCC(=O)C=C(C)CC~~167	4-methyl-1-heptyn-3-ol~C#CC(O)C(C)CCC	3,4-dimethylhex-3-en-2-one~CCC(C)=C(C)C(C)=O~~158	7-octyn-1-ol~C#CCCCCCCO	3-octyn-1-ol~CCCCC#CCCO~~97	3,4,4-trimethyl-1-pentyn-3-ol~C#CC(C)(O)C(C)(C)C	2-octyn-1-ol~CCCCCC#CCO~-18	2-vinyloxy-4-methyl-2-pentene~C=COC(C)=CC(C)C	1-cyclopentyl-2-propen-1-ol~C=CC(O)C1CCCC1	3-ethylcyclohexanone~CCC1CCCC(=O)C1~-62~194	2-propylcyclopentanone~CCCC1CCCC1=O~-68	4,5-dimethyl-4-hexen-3-one~CCC(=O)C(C)=C(C)C	1-(1-methylcyclopentyl)ethanone~CC(=O)C1(C)CCCC1	5-methyl-3-hepten-2-one~CCC(C)C=CC(C)=O	(3-methyl-1-butenyl) (e)-1-propenyl ether~CC=COC=CC(C)C	7-octen-2-one~C=CCCCCC(C)=O~~176	2-methyl-2-hepten-4-one~CCCC(=O)C=C(C)C	3-methylhept-3-en-2-one~CCCC=C(C)C(C)=O	5-octyn-3-ol~CCC#CCC(O)CC	4-octyn-2-ol~CCCC#CCC(C)O	2-vinyloxy-4-methyl-1-pentene~C=COC(=C)CC(C)C	1-methoxy-3-methylidenecyclohexane~C=C1CCCC(OC)C1	2-octen-4-one~CC=CC(=O)CCCC~~178	cyclooct-2-en-1-ol~OC1C=CCCCCC1	exo-2-isobutylidenetetrahydrofuran~CC(C)C=C1CCCO1	1-methoxy-2-methyl-cyclohexene~COC1=C(C)CCCC1	6-methylhept-4-en-2-one~CC(=O)CC=CC(C)C	2-ethyl-4-methyl-pent-2-enal~CCC(C=O)=CC(C)C~~174	3,4-dimethylhex-4-en-2-one~CC=C(C)C(C)C(C)=O	2-methylhepta-2,5-dien-4-ol~CC=CC(O)C=C(C)C	2,3-dimethylcyclohexan-1-one~CC1CCCC(=O)C1C	6-methylhept-2-en-4-one~CC=CC(=O)CC(C)C
C8H14O2	butyl methacrylate~C=C(C)C(=O)OCCCC~-25~164	gamma-octalactone~CCCCC1CCC(=O)O1~91	delta-octanolactone~CCCC1CCCC(=O)O1~-13	1,2,7,8-diepoxyoctane~C(CCC1CO1)CC1CO1~~240	4-methylcyclohexanecarboxylic acid~CC1CCC(C(=O)O)CC1~112	2-allylvaleric acid~C=CCC(CCC)C(=O)O	isobutyl methacrylate~C=C(C)C(=O)OCC(C)C~~153	propan-2-yl 3-methylbut-2-enoate~CC(C)=CC(=O)OC(C)C	allyl isovalerate~C=CCOC(=O)CC(C)C~~154	3-cyclopentylpropionic acid~O=C(O)CCC1CCCC1~131	2,5-dimethyl-3-hexyne-2,5-diol~CC(C)(O)C#CC(C)(C)O~95~206	1,4-divinyloxybutane~C=COCCCCOC=C	2-methylcyclohexane-1-carboxylic acid~CC1CCCCC1C(=O)O~80	cyclohexyl acetate~CC(=O)OC1CCCCC1~-77~174	ethyl (e)-hex-3-enoate~CCC=CCC(=O)OCC~~166	tert-butyl methacrylate~C=C(C)C(=O)OC(C)(C)C~~135	3-propan-2-ylpentane-2,4-dione~CC(=O)C(C(C)=O)C(C)C~~182	3-cyclohexene-1,1-dimethanol~OCC1(CO)CC=CCC1~92	methyl cyclohexanecarboxylate~COC(=O)C1CCCCC1~~183	ethylene glycol diallyl ether~C=CCOCCOCC=C	2-butyn-1-al diethyl acetal~CC#CC(OCC)OCC	2,2,5,5-tetramethyloxolan-3-one~CC1(C)CC(=O)C(C)(C)O1	butyl (e)-but-2-enoate~CC=CC(=O)OCCCC	hex-3-enyl acetate~CCC=CCCOC(C)=O~~198	2-hexenyl acetate~CCCC=CCOC(C)=O~~165	cyclohexylacetic acid~O=C(O)CC1CCCCC1~29~245	1-methyl-1-cyclohexanecarboxylic acid~CC1(C(=O)O)CCCCC1~39~234	cyclohexanone ethylene ketal~C1CCC2(CC1)OCCO2~178	ethyl 2-methyl-4-pentenoate~C=CCC(C)C(=O)OCC~~154	pentyl acrylate~C=CC(=O)OCCCCC	2-ethoxy-4-methyl-3,4-dihydropyran~CCOC1CC(C)C=CO1	methyl 3,3-dimethylpent-4-enoate~C=CC(C)(C)CC(=O)OC	3-methylbutyl prop-2-enoate~C=CC(=O)OCCC(C)C	5,5-dimethylhexane-2,4-dione~CC(=O)CC(=O)C(C)(C)C~106	ethyl 2-hexenoate~CCCC=CC(=O)OCC~~174	5-hexenyl acetate~C=CCCCCOC(C)=O~~170	2-methylpropyl but-2-enoate~CC=CC(=O)OCC(C)C	tert-butyl but-2-enoate~CC=CC(=O)OC(C)(C)C	propyl 2-methylbut-2-enoate~CC=C(C)C(=O)OCCC	1-hexen-3-yl acetate~C=CC(CCC)OC(C)=O~~50	octahydro-3,3′-bifuran~C1CC(C2CCOC2)CO1	1-(1-hydroxycyclohexyl)ethanone~CC(=O)C1(O)CCCCC1~~126	2-octenoic acid~CCCCCC=CC(=O)O~2	isovalerylacetone~CC(=O)CC(=O)CC(C)C	sec-butyl methacrylate~C=C(C)C(=O)OC(C)CC	4,5-octanedione~CCCC(=O)C(=O)CCC~~168	methyl 3,3-dimethyl-2-methylidene-butanoate~C=C(C(=O)OC)C(C)(C)C	ethyl 4-methylpent-3-enoate~CCOC(=O)CC=C(C)C	cycloheptanecarboxylic acid~O=C(O)C1CCCCCC1~98~259	3-propylpentane-2,4-dione~CCCC(C(C)=O)C(C)=O~80	allyl valerate~C=CCOC(=O)CCCC	5-(2-methylpropyl)oxolan-2-one~CC(C)CC1CCC(=O)O1	3,6-octanedione~CCC(=O)CCC(=O)CC~34~211	3,3,5,5-tetramethyloxolan-2-one~CC1(C)CC(C)(C)C(=O)O1	2-(2,4-hexadienyloxy)ethanol~CC=CC=CCOCCO	2-ethyl-2-hexenoic acid~CCCC=C(CC)C(=O)O	octane-2,3-dione~CCCCCC(=O)C(C)=O~~173	3,4-dimethyl-2,5-hexanedione~CC(=O)C(C)C(C)C(C)=O	3-methylpent-3-en-1-yl acetate~CC=C(C)CCOC(C)=O	2-hex-3-enoxyethanal~CCC=CCCOCC=O	2,5-dimethylhexane-3,4-dione~CC(C)C(=O)C(=O)C(C)C~~145	methyl 1-methylcyclopentane-1-carboxylate~COC(=O)C1(C)CCCC1	2-oxonanone~O=C1CCCCCCCO1	sec-butyl crotonate~CC=CC(=O)OC(C)CC	ethyl 2,3-dimethylbut-2-enoate~CCOC(=O)C(C)=C(C)C	ethyl 4-methylpent-2-enoate~CCOC(=O)C=CC(C)C~~58	2,4-octanedione~CCCCC(=O)CC(C)=O~~192	2-ethoxy-6-methyl-3,4-dihydro-2H-pyran~CCOC1CCC=C(C)O1	7,8-dioxabicyclo(4,2,2)decane~C1CCC2CCC(C1)OO2	2-methylbutyl acrylate~C=CC(=O)OCC(C)CC~~158	cycloheptyl methanoate~O=COC1CCCCCC1	3-butenyl butyrate~C=CCCOC(=O)CCC	ethyl 4-methyl-4-pentenoate~C=C(C)CCC(=O)OCC	octanedial~O=CCCCCCCC=O	2,7-octanedione~CC(=O)CCCCC(C)=O	4,4-dimethoxycyclohexene~COC1(OC)CC=CCC1	2,3-diethoxybuta-1,3-diene~C=C(OCC)C(=C)OCC	propyl pent-4-enoate~C=CCCC(=O)OCCC	propan-2-yl pent-4-enoate~C=CCCC(=O)OC(C)C	2-ethoxycyclohexanone~CCOC1CCCCC1=O	propyl (e)-pent-2-enoate~CCC=CC(=O)OCCC	propyl (e)-pent-3-enoate~CC=CCC(=O)OCCC	propan-2-yl (e)-pent-3-enoate~CC=CCC(=O)OC(C)C	2,5-octanedione~CCCC(=O)CCC(C)=O	1,2-dimethoxycyclohexene~COC1=C(OC)CCCC1	1,6-dimethoxycyclohexene~COC1=CCCCC1OC
C8H14OSi	diethyl(furan-2-yl)silane~CC[SiH](CC)C1=CC=CO1
C8H14Si	5-trimethylsilylcyclopentadiene~C[Si](C)(C)C1C=CC=C1	1,1,3,4-tetramethylsilole~CC1=C[Si](C)(C)C=C1C
C8H15N	2-norbornanemethylamine~NCC1CC2CCC1C2	2-(1-cyclohexenyl)ethylamine~NCCC1=CCCCC1~-55	1,2,3,5,6,7,8,8a-octahydroindolizine~C1CCN2CCCC2C1	octanenitrile~CCCCCCCC#N~-53~202	N-allylpiperidine~C=CCN1CCCCC1~52~152	octahydro-1H-indole~C1CCC2NCCC2C1~143~186	3-methylquinuclidine~CC1CN2CCC1CC2	1-(2-methylprop-1-enyl)pyrrolidine~CC(C)=CN1CCCC1	gamma-coniceine~CCCC1=NCCCC1~~174	1-diethylamino-2-butyne~CC#CCN(CC)CC	2-(1-propen-1-yl)piperidine~CC=CC1CCCCN1~8~168	tropane~CN1C2CCCC1CC2~~166	2,6-dimethylcyclohexanimine~CC1CCCC(C)C1=N	N,N-dimethyl-1-cyclohexan-1-amine~CN(C)C1=CCCCC1	2,2-diethylbutanenitrile~CCC(C#N)(CC)CC	N-allylcyclopentylamine~C=CCNC1CCCC1	1,4,4-(ch3)3-1,2,3,4-tetrahydropyridine~CN1C=CC(C)(C)CC1	1-piperidinopropene~CC=CN1CCCCC1	1-but-1-enylpyrrolidine~CCC=CN1CCCC1	2,2-dimethyl-N-prop-2-enyl-propan-1-imine~C=CCN=CC(C)(C)C	1-pent-2-en-3-ylazetidine~CC=C(CC)N1CCC1	N-tert-butylbut-2-en-1-imine~CC=CC=NC(C)(C)C
C8H15NO	tropine~CN1C2CCC1CC(O)C2~63~233	2-azacyclononanone~O=C1CCCCCCCN1~78	pelletierine~CC(=O)CC1CCCCN1~131~195	1-butylpyrrolidin-2-one~CCCCN1CCCC1=O	1-isopropyl-4-piperidone~CC(C)N1CCC(=O)CC1~105	4-(2-methylprop-1-enyl)morpholine~CC(C)=CN1CCOCC1~120	2,4,4,6-tetramethyl-4,5-dihydro-1,3-oxazine~CC1=NC(C)(C)CC(C)O1	1-propyl-4-piperidone~CCCN1CCC(=O)CC1	diallylethanolamine~C=CCN(CC=C)CCO	1-caproylaziridine~CCCCCC(=O)N1CC1	hygrine~CC(=O)CC1CCCN1C~~81	1-acetyl-3-methylpiperidine~CC(=O)N1CCCC(C)C1~-14~239	5-dimethylamino-2-methyl-3-pentyn-2-ol~CN(C)CC#CC(C)(C)O	N-cyclohexylacetamide~CC(=O)NC1CCCCC1~103	N-tert-butylmethacrylamide~C=C(C)C(=O)NC(C)(C)C~59	1-methylazocan-2-one~CN1CCCCCCC1=O	heptyl isocyanate~CCCCCCCN=C=O	1-diethylacetylaziridine~CCC(CC)C(=O)N1CC1	2-hydroxy-2-propylvaleronitrile~CCCC(O)(C#N)CCC	cyclooctanone oxime~ON=C1CCCCCCC1~37	2-(dimethylamino)cyclohexanone~CN(C)C1CCCCC1=O	1-methylhexahydroazocin-5-one~CN1CCCC(=O)CCC1	1-piperidin-2-ylpropan-1-one~CCC(=O)C1CCCCN1
C8H15NS	heptyl isothiocyanate~CCCCCCCN=C=S	2-isothiocyanatoheptane~CCCCCC(C)N=C=S	heptyl thiocyanate~CCCCCCCSC#N
C8H16	2-octene~CC=CCCCCC~-101~126	1,2-dimethylcyclohexane~CC1CCCCC1C~-88~123	1,3-dimethylcyclohexane~CC1CCCC(C)C1~-76~124	4-octene~CCCC=CCCC~-119~123	1-octene~C=CCCCCCC~-102~121	diisobutylene~C=C(C)CC(C)(C)C~-94~101	6-methyl-1-heptene~C=CCCCC(C)C~~113	1-ethyl-3-methyl-cyclopentane~CCC1CCC(C)C1~-130~121	1,2,4-trimethylcyclopentane~CC1CC(C)C(C)C1~-131~110	diisopropylethylene~CC(C)C=CC(C)C~-95~102	3-octene~CCC=CCCCC~-110~123	3,4,4-trimethylpent-2-ene~CC=C(C)C(C)(C)C~~112	2,2-dimethylhex-3-ene~CCC=CC(C)(C)C~-137~101	1,1-dimethylcyclohexane~CC1(C)CCCCC1~-33~120	2-ethyl-1-hexene~C=C(CC)CCCC~~120	4,5-dimethyl-trans-2-hexene~CC=CC(C)C(C)C	4-ethyl-1-hexene~C=CCC(CC)CC	2,4,4-trimethyl-2-pentene~CC(C)=CC(C)(C)C~-106~105	1,2,3-trimethylcyclopentane~CC1CCC(C)C1C~-113~118	isopropylcyclopentane~CC(C)C1CCCC1~-111~126	1,1,3-trimethylcyclopentane~CC1CCC(C)(C)C1~-142~105	2-methyl-trans-3-heptene~CCCC=CC(C)C~-108~114	3,4-dimethylhex-3-ene~CCC(C)=C(C)CC~~119	1-ethyl-2-methyl-cyclopentane~CCC1CCCC1C~-109~121	3-ethyl-2-methyl-pent-2-ene~CCC(CC)=C(C)C~~115	camphocean~CC1CCCC1(C)C~-22~114	3-ethylhex-1-ene~C=CC(CC)CCC~~110	2,3,4-trimethyl-2-pentene~CC(C)=C(C)C(C)C~-113~116	5,5-dimethylhex-1-ene~C=CCCC(C)(C)C~~102	1-methylbutylcyclopropane~CCCC(C)C1CC1~-118~118	5,5-dimethyl-2-hexene~CC=CCC(C)(C)C	propylcyclopentane~CCCC1CCCC1~-117~131	2-methyl-1-heptene~C=C(C)CCCCC~-90~119	2,3-dimethyl-1-hexene~C=C(C)C(C)CCC~~111	3-methyl-1-heptene~C=CC(C)CCCC~~111	2,3-dimethyl-2-hexene~CCCC(C)=C(C)C~-115~122	1,2-diethylcyclobutane~CCC1CCC1CC	2,3,4-trimethyl-1-pentene~C=C(C)C(C)C(C)C~~108	pentylcyclopropane~CCCCCC1CC1~~128	2-ethyl-3-methyl-1-pentene~C=C(CC)C(C)CC~~113	4-methyl-2-heptene~CC=CC(C)CCC~~114	3-ethyl-3-methyl-1-pentene~C=CC(C)(CC)CC~~111	(1,2-dimethylpropyl)cyclopropane~CC(C)C(C)C1CC1~~115	2,3-dimethyl-3-hexene~CCC=C(C)C(C)C	4-ethylhex-2-ene~CC=CC(CC)CC	3-ethyl-2-methyl-pent-1-ene~C=C(C)C(CC)CC~-113~109	5-methyl-3-heptene~CCC=CC(C)CC	6-methylhept-3-ene~CCC=CCC(C)C~~130	2,2-dimethyl-3-methylidene-pentane~C=C(CC)C(C)(C)C~~117	5-methyl-2-heptene~CC=CCC(C)CC	2-methyl-3-methylidene-hexane~C=C(CCC)C(C)C	cyclooctane~C1CCCCCCC1~15~151	ethylcyclohexane~CCC1CCCCC1~-111~132	2,5-dimethyl-2-hexene~CC(C)=CCC(C)C~~113	4,5-dimethyl-1-hexene~C=CCC(C)C(C)C~~109	4,4-dimethyl-1-hexene~C=CCC(C)(C)CC	3,4-dimethyl-2-hexene~CC=C(C)C(C)CC	3-methyl-3-heptene~CCCC=C(C)CC	3,4-dimethyl-1-hexene~C=CC(C)C(C)CC	3-ethyl-3-hexene~CCC=C(CC)CC	2,4-dimethyl-1-hexene~C=C(C)CC(C)CC	3-methyl-2-heptene~CC=C(C)CCCC~~121	2-ethyl-4-methyl-1-pentene~C=C(CC)CC(C)C	1-butyl-2-methylcyclopropane~CCCCC1CC1C~~122	1-ethyl-1-methylcyclopentane~CCC1(C)CCCC1~-144~122	4-methylhept-1-ene~C=CCC(C)CCC~~113	2,3,3-trimethyl-1-pentene~C=C(C)C(C)(C)CC~-69~108	2-methyl-2-heptene~CCCCC=C(C)C~-122~122	5-methyl-1-heptene~C=CCCC(C)CC~~113	3,3-dimethyl-1-hexene~C=CC(C)(C)CCC~~104	4,4-dimethylhex-2-ene~CC=CC(C)(C)CC	2,4-dimethyl-2-hexene~CCC(C)C=C(C)C~~111	4-methylideneheptane~C=C(CCC)CCC	2,4-dimethylhex-3-ene~CCC(C)=CC(C)C~~109	3,3,4-trimethylpent-1-ene~C=CC(C)(C)C(C)C~~105	3,4,4-trimethylpent-1-ene~C=CC(C)C(C)(C)C~~104	3,5-dimethyl-1-hexene~C=CC(C)CC(C)C	1,4-dimethylcyclohexane~CC1CCC(C)CC1~-37~119	methylcycloheptane~CC1CCCCCC1~~134	2,5-dimethyl-1-hexene~C=C(C)CCC(C)C~~112	4-methylhept-3-ene~CCC=C(C)CCC~~118	3-ethyl-4-methyl-pent-2-ene~CC=C(CC)C(C)C~~114	1,1-dimethyl-2-propyl-cyclopropane~CCCC1CC1(C)C~~106	6-methylhept-2-ene~CC=CCCC(C)C~~118	3,5-dimethyl-2-hexene~CC=C(C)CC(C)C	3-ethylhex-2-ene~CC=C(CC)CCC
C8H16N2	1,4-bis(dimethylamino)-2-butyne~CN(C)CC#CCN(C)C	N,N'-diethyl-2-butyne-1,4-diamine~CCNCC#CCNCC	N,N'-diisopropylideneethane-1,2-diamine~CC(C)=NCCN=C(C)C	methyl ethyl ketone azine~CCC(C)=NN=C(C)CC~~170	4-(diethylamino)butanenitrile~CCN(CC)CCCC#N	bipyrrolidine~C1CCN(N2CCCC2)C1	N,N-diethyl-3,3-dimethyl-azirin-2-amine~CCN(CC)C1=NC1(C)C	2-(dipropylamino)ethanenitrile~CCCN(CC#N)CCC	N,N'-di(propan-2-yl)ethane-1,2-diimine~CC(C)N=CC=NC(C)C	3-(butylamino)-2-methylpropanenitrile~CCCCNCC(C)C#N	1,3-dimethyl-2-propan-2-ylidene-imidazolidine~CC(C)=C1N(C)CCN1C	1-isobutyl-3-methyl-2-pyrazoline~CC1=NN(CC(C)C)CC1	1,2,4,5-tetramethyl-3,6-dihydropyridazine~CC1=C(C)CN(C)N(C)C1	3,3,6,6-tetramethyl-4,5-dihydropyridazine~CC1(C)CCC(C)(C)N=N1	2-aminooctanenitrile~CCCCCCC(N)C#N	N-(butylideneamino)but-2-en-1-amine~CC=CCNN=CCCC	1-(azetidin-1-yl)piperidine~C1CCN(N2CCC2)CC1	2-amino-2-methylheptanenitrile~CCCCCC(C)(N)C#N	methylallylhydrazone methyl ethyl ketone~C=CCN(C)N=C(C)CC
C8H16O	4-methylcyclohexanemethanol~CC1CCC(CO)CC1~~202	octanal~CCCCCCCC=O~-23~174	1,2-epoxyoctane~CCCCCCC1CO1~~65	3,5-dimethylcyclohexanol~CC1CC(C)CC(O)C1~12~187	1-octen-3-ol~C=CC(O)CCCCC~-49~174	2-ethylhexanal~CCCCC(C=O)CC~-100~161	4-ethylcyclohexanol~CCC1CCC(O)CC1~195	3-octanone~CCCCCC(=O)CC~-23~166	2-octanone~CCCCCCC(C)=O~-20~173	2-cyclohexylethanol~OCCC1CCCCC1~-20~208	2,6-dimethylcyclohexanol~CC1CCCC(C)C1O~32~176	5-methyl-3-heptanone~CCC(=O)CC(C)CC~-57~159	sulcatol~CC(C)=CCCC(C)O~~186	diisobutylene oxide~CC(C)(C)CC1(C)CO1~-64~141	2,5-dimethyl-3-hexanone~CC(C)CC(=O)C(C)C~~148	1-cyclohexylethanol~CC(O)C1CCCCC1~140~189	2,2,4-trimethyl-3-pentanone~CC(C)C(=O)C(C)(C)C~-29~146	ethyl isoamyl ketone~CCC(=O)CCC(C)C~~167	3-octen-1-ol~CCCCC=CCCO	2-methyl-4-heptanone~CCCC(=O)CC(C)C~~155	3-cyclopentyl-1-propanol~OCCCC1CCCC1	6-methylheptan-2-one~CC(=O)CCCC(C)C~~166	1-ethylcyclohexanol~CCC1(O)CCCCC1~34~166	2,2,5,5-tetramethyltetrahydrofuran~CC1(C)CCC(C)(C)O1~~112	1-methylcycloheptanol~CC1(O)CCCCCC1~~184	2,3-epoxy-2,4,4-trimethyl pentane~CC(C)(C)C1OC1(C)C	2,2-dimethyl-5-hexen-3-ol~C=CCC(O)C(C)(C)C	allyl pentyl ether~C=CCOCCCCC	2,2-dimethyl-3-hexanone~CCCC(=O)C(C)(C)C~~147	2-butyltetrahydrofuran~CCCCC1CCCO1~~160	2-methyl-3-heptanone~CCCCC(=O)C(C)C~~158	3-octen-2-ol~CCCCC=CC(C)O	2-propylpentanal~CCCC(C=O)CCC~~160	2-octen-4-ol~CC=CC(O)CCCC~70~175	2,4-dimethylcyclohexanol~CC1CCC(O)C(C)C1~~179	1-propyl-1-cyclopentanol~CCCC1(O)CCCC1~-37~171	2,3-dimethyl-5-hexen-3-ol~C=CCC(C)(O)C(C)C	2-methyl-6-hepten-3-ol~C=CCCC(O)C(C)C	4-octanone~CCCCC(=O)CCC~~166	2-methylheptanal~CCCCCC(C)C=O~~162	6-methylhept-3-en-1-ol~CC(C)CC=CCCO	2-ethylcyclohexanol~CCC1CCCCC1O~~76	1-ethenoxyhexane~C=COCCCCCC~~143	2-octenol-1~CCCCCC=CCO	3,3-dimethylcyclohexanol~CC1(C)CCCC(O)C1~11~186	3,4-dimethyl-2-hexanone~CCC(C)C(C)C(C)=O~~158	3-methyl-2-heptanone~CCCCC(C)C(C)=O~~164	2,3-dimethylcyclohexanol~CC1CCCC(O)C1C	4,4-dimethylcyclohexan-1-ol~CC1(C)CCC(O)CC1~~186	4-methyl-1-hepten-4-ol~C=CCC(C)(O)CCC	3-ethyl-5-hexen-3-ol~C=CCC(O)(CC)CC	2,2,4,4-tetramethyltetrahydrofuran~CC1(C)COC(C)(C)C1	4,4-dimethyl-3-hexanone~CCC(=O)C(C)(C)CC~~151	3-ethyl-3-methyl-2-pentanone~CCC(C)(CC)C(C)=O~~154	3-ethyl-4-methylpentan-2-one~CCC(C(C)=O)C(C)C~~154	2,2-dimethylcyclohexan-1-ol~CC1(C)CCCCC1O	tetrahydro-2-methyl-2-(1-methylethyl)furan~CC(C)C1(C)CCCO1~~142	cyclooctanol~OC1CCCCCCC1~25	3-methylheptan-4-one~CCCC(=O)C(C)CC~~154	3,3-dimethyl-2-hexanone~CCCC(C)(C)C(C)=O	2-ethylhex-2-enol~CCCC=C(CC)CO	cycloheptylmethanol~OCC1CCCCCC1	2,4-dimethyl-3-hexanone~CCC(C)C(=O)C(C)C~~146	3,4-dimethylcyclohexanol~CC1CCC(O)CC1C~-1~189	3,4,4-trimethylpentan-2-one~CC(=O)C(C)C(C)(C)C~~147	2-methyl-1-hepten-3-ol~C=C(C)C(O)CCCC	2-cyclopropylpentan-2-ol~CCCC(C)(O)C1CC1~~164	3-methylhept-6-en-1-ol~C=CCCC(C)CCO	4-methyl-3-heptanone~CCCC(C)C(=O)CC	2,5-diethyltetrahydrofuran~CCC1CCC(CC)O1~~142	4-methyl-2-heptanone~CCCC(C)CC(C)=O~~156	2,5-dimethylcyclohexanol~CC1CCC(C)C(O)C1~~178	3,5-dimethylhex-1-en-3-ol~C=CC(C)(O)CC(C)C~~146	3,4,4-trimethyl-1-penten-3-ol~C=CC(C)(O)C(C)(C)C	2-propyltetrahydropyran~CCCC1CCCCO1	1-ethoxy-4-methyl-pent-1-ene~CCOC=CCC(C)C	1,4-dimethylcyclohexanol~CC1CCC(C)(O)CC1~50~170	2,2-dimethyl-n-hexanal~CCCCC(C)(C)C=O	2,5-dimethylhex-4-en-3-ol~CC(C)=CC(O)C(C)C	4-ethylhexanal~CCC(CC)CCC=O	methoxymethylcyclohexane~COCC1CCCCC1	5-methyl-2-heptanone~CCC(C)CCC(C)=O~~163	7-octen-4-ol~C=CCCC(O)CCC	(3,3-dimethyl-1-butenyl) ethyl ether~CCOC=CC(C)(C)C	1-octen-4-ol~C=CCC(O)CCCC	2-isopropoxy-3-methyl-1-butene~C=C(OC(C)C)C(C)C	2-methyl-3-methoxy-2-hexene~CCCC(OC)=C(C)C	2,5-dimethyl-5-hexen-3-ol~C=C(C)CC(O)C(C)C	4-methylhept-4-en-3-ol~CCC=C(C)C(O)CC	5-methyl-1-hepten-4-ol~C=CCC(O)C(C)CC	3,3,4-trimethylpentan-2-one~CC(=O)C(C)(C)C(C)C~~152	2-methoxy-4,4-dimethyl-pent-2-ene~COC(C)=CC(C)(C)C	5-methylheptanal~CCC(C)CCCC=O
C8H16O2	valproic acid~CCCC(CCC)C(=O)O~25~223	octanoic acid~CCCCCCCC(=O)O~17~240	2-ethylhexanoic acid~CCCCC(CC)C(=O)O~-59~228	2,2,4,4-tetramethylcyclobutane-1,3-diol~CC1(C)C(O)C(C)(C)C1O~133	1,4-cyclohexanedimethanol~OCC1CCC(CO)CC1~43~283	4-methyl-2-pentyl acetate~CC(=O)OC(C)CC(C)C~-64~148	butyl butyrate~CCCCOC(=O)CCC~-91~165	2-(3-methylbutoxymethyl)oxirane~CC(C)CCOCC1CO1	isoamyl propionate~CCC(=O)OCCC(C)C~~173	ethyl caproate~CCCCCC(=O)OCC~-68~165	hexyl acetate~CCCCCCOC(C)=O~-61~171	ethylene glycol butyl vinyl ether~C=COCCOCCCC	isobutyl isobutyrate~CC(C)COC(=O)C(C)C~-81~148	isobutyl butyrate~CCCC(=O)OCC(C)C~~157	pentyl propionate~CCCCCOC(=O)CC~-73~166	2-methylheptanoic acid~CCCCCC(C)C(=O)O	methyl heptanoate~CCCCCCC(=O)OC~-56~170	ethyl 2-methylpentanoate~CCCC(C)C(=O)OCC~~154	isopropyl isovalerate~CC(C)CC(=O)OC(C)C~~147	butyl isobutyrate~CCCCOC(=O)C(C)C~~154	propyl 3-methylbutanoate~CCCOC(=O)CC(C)C~~155	2-methylpentyl acetate~CCCC(C)COC(C)=O~~163	propyl valerate~CCCCC(=O)OCCC~-71~167	sec-butyl butyrate~CCCC(=O)OC(C)CC~~152	2,2,4,6-tetramethyl-1,3-dioxane~CC1CC(C)OC(C)(C)O1	ethyl 3-methylvalerate~CCOC(=O)CC(C)CC~~210	heptyl formate~CCCCCCCOC=O~~184	1,1-dimethoxycyclohexane~COC1(OC)CCCCC1	2-ethoxy-4-methyl-oxane~CCOC1CC(C)CCO1	ethyl 2-ethylbutyrate~CCOC(=O)C(CC)CC~151	ethyl tert-butylacetate~CCOC(=O)CC(C)(C)C~~102	2-isobutyl-4-methyl-1,3-dioxolane~CC(C)CC1OCC(C)O1	ethyl 4-methylvalerate~CCOC(=O)CCC(C)C~~163	1,2-dimethoxycyclohexane~COC1CCCCC1OC	butyroin~CCCC(=O)C(O)CCC~-10~185	3-hydroxy-2-ethylhexanal~CCCC(O)C(C=O)CC~~108	2-ethylbutyl acetate~CCC(CC)COC(C)=O~-100~161	1,5-cyclooctanediol~OC1CCCC(O)CCC1	2-(1-hydroxyethyl)cyclohexanol~CC(O)C1CCCCC1O	propyl 2-methylbutyrate~CCCOC(=O)C(C)CC	isopropyl 2-methylbutyrate~CCC(C)C(=O)OC(C)C	tert-butyl butanoate~CCCC(=O)OC(C)(C)C~~136	isopropyl valerate~CCCCC(=O)OC(C)C	1-methylpentyl acetate~CCCCC(C)OC(C)=O~~158	((pentyloxy)methyl) oxirane~CCCCCOCC1CO1	2-isopropoxytetrahydropyran~CC(C)OC1CCCCO1	isopropyl pivalate~CC(C)OC(=O)C(C)(C)C~~128	3,3,6,6-tetramethyl-1,2-dioxane~CC1(C)CCC(C)(C)OO1~-26	2-butyl-4-methyl-1,3-dioxolane~CCCCC1OCC(C)O1	2,2-diethylbutanoic acid~CCC(CC)(CC)C(=O)O~40~221	4,4-diethoxybut-1-ene~C=CCC(OCC)OCC	methyl 5-methylhexanoate~COC(=O)CCCC(C)C~~166	2-methylbutan-2-yl propanoate~CCC(=O)OC(C)(C)CC	3-methylbutan-2-yl propanoate~CCC(=O)OC(C)C(C)C	3-ethylhexanoic acid~CCCC(CC)CC(=O)O	2-pentan-2-yl-1,3-dioxolane~CCCC(C)C1OCCO1	1,1-dimethoxyhex-2-ene~CCCC=CC(OC)OC	1-methylpropyl isobutyrate~CCC(C)OC(=O)C(C)C	methyl 2-ethylpentanoate~CCCC(CC)C(=O)OC	1,1-diethoxybut-2-ene~CC=CC(OCC)OCC~~148	2-methylbutyl propionate~CCC(=O)OCC(C)CC	1,3-cyclohexanedimethanol~OCC1CCCC(CO)C1~~106	propyl pivalate~CCCOC(=O)C(C)(C)C	methyl 2,3,3-trimethylbutanoate~COC(=O)C(C)C(C)(C)C	2-(2-methylbutan-2-yloxymethyl)oxirane~CCC(C)(C)OCC1CO1	methyl 2-methylhexanoate~CCCCC(C)C(=O)OC~~78	methyl 4-methylhexanoate~CCC(C)CCC(=O)OC~~166	1-methylbutyl propionate~CCCC(C)OC(=O)CC~~148	2-methyl-3-pentyl acetate~CCC(OC(C)=O)C(C)C	3-(hydroxymethyl)heptan-2-one~CCCCC(CO)C(C)=O	3-ethoxy-4-methylpentanal~CCOC(CC=O)C(C)C	2-tert-butyl-4-methyl-1,3-dioxolane~CC1COC(C(C)(C)C)O1	2-methyl-4-tert-butyl-1,3-dioxolane~CC1OCC(C(C)(C)C)O1	2-methylpentan-2-yl acetate~CCCC(C)(C)OC(C)=O	2,2,4-trimethyl-3-keto-pentanol~CC(C)C(=O)C(C)(C)CO	methyl 2-ethyl-2-methyl-butanoate~CCC(C)(CC)C(=O)OC	2-propoxy-tetrahydropyran~CCCOC1CCCCO1	3,3-dimethylhexanoic acid~CCCC(C)(C)CC(=O)O~~209	2-tert-butoxytetrahydrofuran~CC(C)(C)OC1CCCO1	2-(2-methoxyethoxy)-3-methyl-1-butene~C=C(OCCOC)C(C)C	2-tert-butyl-1,3-dioxane~CC(C)(C)C1OCCCO1~~148	ethyl 2,3-dimethylbutanoate~CCOC(=O)C(C)C(C)C	1-cyclohexylethane-1,2-diol~OCC(O)C1CCCCC1~43	4-hydroxy-3-methylheptan-2-one~CCCC(O)C(C)C(C)=O	1,1-dimethoxyhex-3-ene~CCC=CCC(OC)OC	2,2,4-trimethyl-3-hydroxypentanal~CC(C)C(O)C(C)(C)C=O	2,2,5,5-tetramethyl-1,3-dioxane~CC1(C)COC(C)(C)OC1~~144
C8H16OS	2,2,4,6-tetramethyl-1,3-oxathiane~CC1CC(C)SC(C)(C)O1	2-(butylmercapto)ethyl vinyl ether~C=COCCSCCCC	butyl butanethioate~CCCCSC(=O)CCC
C8H16OSi	1-(trimethylsilyloxy)cyclopentene~C[Si](C)(C)OC1=CCCC1~~158	trimethyl(2-methylbut-3-yn-2-yloxy)silane~C#CC(C)(C)O[Si](C)(C)C~42
C8H16S	2-butyltetrahydrothiophene~CCCCC1CCCS1	1-(t-butylthio)-2-butene~CC=CCSC(C)(C)C
C8H16Si	(triethylsilyl)acetylene~C#C[Si](CC)(CC)CC	1-(trimethylsilyl)-1-pentyne~CCCC#C[Si](C)(C)C~~134	diallyldimethylsilane~C=CC[Si](C)(C)CC=C~~138	1,1-diethyl-1-sila-3-cyclopentene~CC[Si]1(CC)CC=CC1
C8H17N	2-propylpiperidine~CCCC1CCCCN1~99~166	N,4-dimethylcyclohexanamine~CNC1CCC(C)CC1	N,N-dimethylcyclohexylamine~CN(C)C1CCCCC1~-60~161	N-ethylcyclohexylamine~CCNC1CCCCC1~-44~164	1,3,5-trimethylpiperidine~CC1CC(C)CN(C)C1~~142	2-cyclohexylethanamine~NCCC1CCCCC1~304	1-cyclohexylethylamine~CC(N)C1CCCCC1	5-ethyl-2-methylpiperidine~CCC1CCC(C)NC1~-15~160	n-butylidenebutylamine~CCCC=NCCCC~~145	1-butylpyrrolidine~CCCCN1CCCC1~~154	cycloheptanemethylamine~NCC1CCCCCC1	azonane~C1CCCCNCCC1~-19	1,2,6-trimethylpiperidine~CC1CCCC(C)N1C	N-(2-methylpropylidene)-butylamine~CCCCN=CC(C)C	1-ethyl-2-methylpiperidine~CCN1CCCCC1C~~146	cyclooctylamine~NC1CCCCCCC1~-48~190	1-cyclohexyl-N-methylmethanamine~CNCC1CCCCC1~~144	1-propylpiperidine~CCCN1CCCCC1~123~152	N-isopropylpiperidine~CC(C)N1CCCCC1	2,3-dimethylcyclohexylamine~CC1CCCC(N)C1C~~159	4-propylpiperidine~CCCC1CCNCC1~~173	4-isopropylpiperidine~CC(C)C1CCNCC1~~170	2,4,6-trimethylpiperidine~CC1CC(C)NC(C)C1~~145	1-(2-methylpropyl)pyrrolidine~CC(C)CN1CCCC1	2-butylpyrrolidine~CCCCC1CCCN1	2,2,5,5-tetramethylpyrrolidine~CC1(C)CCC(C)(C)N1~~108	1-ethyl-3-methylpiperidine~CCN1CCCC(C)C1~~146	1-methyloctahydroazocine~CN1CCCCCCC1	2,2,4-trimethylpiperidine~CC1CCNC(C)(C)C1~~148	1,4,4-trimethylpiperidine~CN1CCC(C)(C)CC1	N,N-diethyl-2-methyl-prop-1-en-1-amine~CCN(C=C(C)C)CC
C8H17NO	valnoctamide~CCC(C)C(CC)C(N)=O~114	valpromide~CCCC(CCC)C(N)=O~125	N-cyclohexylethanolamine~OCCNC1CCCCC1~40~235	1-piperidinepropanol~OCCCN1CCCCC1~~226	oxyconine~CCC(O)C1CCCCN1~121~226	4-(diethylamino)butan-2-one~CCN(CC)CCC(C)=O~83	2-(dimethylamino)cyclohexan-1-ol~CN(C)C1CCCCC1O~~198	5-methyl-3-heptanone oxime~CCC(CC(C)CC)=NO	N,N-diethylbutanamide~CCCC(=O)N(CC)CC~~206	N,N-dimethylhexanamide~CCCCCC(=O)N(C)C	4-(aminomethyl)cyclohexanemethanol~NCC1CCC(CO)CC1	4-piperidinepropanol~OCCCC1CCNCC1~65	N,N-diisopropylacetamide~CC(=O)N(C(C)C)C(C)C~~196	4-isobutylmorpholine~CC(C)CN1CCOCC1~~181	octanamide~CCCCCCCC(N)=O~105~239	4-butylmorpholine~CCCCN1CCOCC1~-57~214	2-octanone oxime~CCCCCCC(C)=NO~-6	2-(azepan-1-yl)ethanol~OCCN1CCCCCC1	pseudoconhydrine~CCCC1CCC(O)CN1~106~236	octanaloxime~CCCCCCCC=NO	3,4-dimethylpyrrolidine ethanol~CC1CN(CCO)CC1C	n-hexylacetamide~CCCCCCNC(C)=O	N,N-dipropylacetamide~CCCN(CCC)C(C)=O~~227	2-tert-butyloxazinane~CC(C)(C)N1CCCCO1	N-(2-methylpropyl)butanamide~CCCC(=O)NCC(C)C	n-butylbutanamide~CCCCNC(=O)CCC	N,N-diethyl-2-methyl-propanamide~CCN(CC)C(=O)C(C)C	N-octan-4-ylidenehydroxylamine~CCCCC(CCC)=NO	octanone-3-oxime~CCCCCC(CC)=NO
C8H17NS	2-(1-methylbutyl)thiazolidine~CCCC(C)C1NCCS1
C8H18	Octane~CCCCCCCC~-57~126	hexamethylethane~CC(C)(C)C(C)(C)C~101~106	Isooctane~CC(C)CC(C)(C)C~-107~99	2,2-dimethylhexane~CCCCC(C)(C)C~-121~107	2-methylheptane~CCCCCC(C)C~-109~118	2,4-dimethylhexane~CCC(C)CC(C)C~~109	3-methylheptane~CCCCC(C)CC~-120~119	2,5-dimethylhexane~CC(C)CCC(C)C~-91~109	2,2,3-trimethylpentane~CCC(C)C(C)(C)C~-112~110	3-ethyl-2-methylpentane~CCC(CC)C(C)C~-115~116	2,3,4-trimethylpentane~CC(C)C(C)C(C)C~-109~113	2,3-dimethylhexane~CCCC(C)C(C)C~~116	4-methylheptane~CCCC(C)CCC~-121~118	3-ethyl-3-methylpentane~CCC(C)(CC)CC~-91~118	2,3,3-trimethylpentane~CCC(C)(C)C(C)C~-101~115	3,3-dimethylhexane~CCCC(C)(C)CC~-126~112	3,4-dimethylhexane~CCC(C)C(C)CC~~118	3-ethylhexane~CCCC(CC)CC~~118
C8H18N2	N,N'-dimethylcyclohexane-1,2-diamine~CNC1CCCCC1NC	1,4-cyclohexanedimethanamine~NCC1CCC(CN)CC1~-9~114	2-methyl-1-propan-2-ylpiperazine~CC(C)N1CCNCC1C	1,3-bis(aminomethyl)cyclohexane~NCC1CCCC(CN)C1~-70~220	ditert-butyldiazene~CC(C)(C)N=NC(C)(C)C~-15	1-butylpiperazine~CCCCN1CCNCC1~~187	N,N'-diethylbut-2-ene-1,4-diamine~CCNCC=CCNCC	1,2,3,6-tetramethyl-1,2-diazinane~CC1CCC(C)N(C)N1C	N,N,N',N'-tetramethyl-2-butene-1,4-diamine~CN(C)CC=CCN(C)C~~172	1,4-diethylpiperazine~CCN1CCN(CC)CC1~~174	dibutyldiazene~CCCCN=NCCCC	2,2,4,4-tetramethylcyclobutane-1,3-diamine~CC1(C)C(N)C(C)(C)C1N	diisobutyl diazene~CC(C)CN=NCC(C)C	1,2-di(propan-2-yl)-1,2-diazetidine~CC(C)N1CCN1C(C)C	N,N-dimethyl-N'-pentyl-methanimidamide~CCCCCN=CN(C)C	N,N,N',N'-tetramethyl-1-butene-1,3-diamine~CC(C=CN(C)C)N(C)C~~64	acetone ethylisopropylhydrazone~CCN(N=C(C)C)C(C)C	1,2-diethyl-1,2-diazinane~CCN1CCCCN1CC	N,N-dimethylazepan-1-amine~CN(C)N1CCCCCC1	N-(butylideneamino)butan-1-amine~CCCC=NNCCCC
C8H18O	2-octanol~CCCCCCC(C)O~-39~178	1-octanol~CCCCCCCCO~-15~195	1-(1,1-dimethylethoxy)-2-methylpropane~CC(C)COC(C)(C)C~-111~113	3-octanol~CCCCCC(O)CC~-45~184	2-(1,1-dimethylethoxy)butane~CCC(C)OC(C)(C)C~~114	butyl ether~CCCCOCCCC~-96~142	2-ethylhexanol~CCCCC(CC)CO~-70~186	6-methylheptan-1-ol~CC(C)CCCCCO~-106~191	di-sec-butyl ether~CCC(C)OC(C)CC~-100~122	2,2,4-trimethyl-3-pentanol~CC(C)C(O)C(C)(C)C~-13~151	1-ethoxyhexane~CCCCCCOCC~~142	isobutyl ether~CC(C)COCC(C)C~-83~123	di-tert-butyl ether~CC(C)(C)OC(C)(C)C~~107	2,2,4-trimethylpentan-1-ol~CC(C)CC(C)(C)CO~166	3-ethyl-2-methyl-3-pentanol~CCC(O)(CC)C(C)C~~160	4-octanol~CCCCC(O)CCC~~175	2,3,4-trimethyl-3-pentanol~CC(C)C(C)(O)C(C)C~~156	2-methyl-1-heptanol~CCCCCC(C)CO~-112~180	2-ethyl-4-methyl-pentan-1-ol~CCC(CO)CC(C)C~~176	2,5-dimethyl-2-hexanol~CC(C)CCC(C)(C)O~~154	2,4,4-trimethyl-2-pentanol~CC(C)(C)CC(C)(C)O~-20~146	3,4-dimethyl-2-hexanol~CCC(C)C(C)C(C)O~~166	2,2-dimethyl-1-hexanol~CCCCC(C)(C)CO~~172	4-methyl-3-heptanol~CCCC(C)C(O)CC~-123~157	2,4,4-trimethyl-1-pentanol~CC(CO)CC(C)(C)C~~170	6-methyl-3-heptanol~CCC(O)CCC(C)C~-61~166	2-methyl-4-heptanol~CCCC(O)CC(C)C~-81~167	6-methyl-2-heptanol~CC(C)CCCC(C)O~-105~173	2,2-dimethyl-3-hexanol~CCCC(O)C(C)(C)C~~156	3,5-dimethyl-3-hexanol~CCC(C)(O)CC(C)C~~151	4-methyl-1-heptanol~CCCC(C)CCCO~~184	5-methyl-1-heptanol~CCC(C)CCCCO~~183	3-methyl-3-heptanol~CCCCC(C)(O)CC~-83~166	3-ethyl-3-hexanol~CCCC(O)(CC)CC~~160	5-methyl-3-heptanol~CCC(C)CC(O)CC~-91~154	2,4-dimethyl-3-hexanol~CCC(C)C(O)C(C)C~~161	2,3-dimethyl-2-hexanol~CCCC(C)C(C)(C)O~~151	pentyl propyl ether~CCCCCOCCC~~132	4-ethyl-3-hexanol~CCC(O)C(CC)CC~~164	5,5-dimethylhexan-1-ol~CC(C)(C)CCCCO	3-methyl-1-heptanol~CCCCC(C)CCO~-90~186	3,3-dimethyl-1-hexanol~CCCC(C)(C)CCO	3,4,4-trimethyl-3-pentanol~CCC(C)(O)C(C)(C)C~150~153	1-isobutoxybutane~CCCCOCC(C)C~~135	2,5-dimethyl-3-hexanol~CC(C)CC(O)C(C)C~~158	3-methyl-4-heptanol~CCCC(O)C(C)CC~~165	2-propyl-1-pentanol~CCCC(CO)CCC~~179	4-methyl-4-heptanol~CCCC(C)(O)CCC~-82~166	1-tert-butoxybutane~CCCCOC(C)(C)C~~124	isopropyl pentyl ether~CCCCCOC(C)C~~126	3,4-dimethyl-3-hexanol~CCC(C)C(C)(O)CC~~151	3-ethyl-2-methyl-2-pentanol~CCC(CC)C(C)(C)O~~156	2-methoxy-2,3,3-trimethyl-butane~COC(C)(C)C(C)(C)C	2,5-dimethyl-1-hexanol~CC(C)CCC(C)CO	2-ethyl-2-methyl-pentan-1-ol~CCCC(C)(CC)CO~174	4,4-dimethyl-1-hexanol~CCC(C)(C)CCCO	2,4-dimethylhexan-2-ol~CCC(C)CC(C)(C)O	4,4-dimethyl-3-hexanol~CCC(O)C(C)(C)CC~~160	2-methyl-2-heptanol~CCCCCC(C)(C)O~-50~173	2,3,4-trimethylpentan-2-ol~CC(C)C(C)C(C)(C)O	3-methyl-2-heptanol~CCCCC(C)C(C)O~~166	5-methyl-2-heptanol~CCC(C)CCC(C)O~-61~172	2-methyl-3-heptanol~CCCCC(O)C(C)C~~154	2,3-dimethyl-3-hexanol~CCCC(C)(O)C(C)C~~158	3,3-dimethyl-2-hexanol~CCCC(C)(C)C(C)O	2,3,3-trimethyl-2-pentanol~CCC(C)(C)C(C)(C)O	4-methyl-2-heptanol~CCCC(C)CC(C)O~-102~171	5,5-dimethyl-2-hexanol~CC(O)CCC(C)(C)C~~166	3-ethyl-3-methyl-2-pentanol~CCC(C)(CC)C(C)O	1-butan-2-yloxybutane~CCCCOC(C)CC~~130	2,3,4-trimethyl-1-pentanol~CC(C)C(C)C(C)CO	3-methoxy-3-methyl-hexane~CCCC(C)(CC)OC	3,3-dimethyl-2-ethyl-1-butanol~CCC(CO)C(C)(C)C	2,2,3,3-tetramethyl-1-butanol~CC(C)(C)C(C)(C)CO	5,5-dimethyl-3-hexanol~CCC(O)CC(C)(C)C	3-methyl-2-isopropyl-1-butanol~CC(C)C(CO)C(C)C	3,3,4-trimethyl-2-pentanol~CC(C)C(C)(C)C(C)O~~165	2,2-diethyl-1-butanol~CCC(CC)(CC)CO	3-ethoxy-2,2-dimethyl-butane~CCOC(C)C(C)(C)C	2-methoxyheptane~CCCCCC(C)OC	2-methyl-2-propan-2-yloxy-butane~CCC(C)(C)OC(C)C	2-methoxy-2-methyl-hexane~CCCCC(C)(C)OC	3,5-dimethyl-1-hexanol~CC(C)CC(C)CCO	2,2,3-trimethyl-1-pentanol~CCC(C)C(C)(C)CO~~172	2,4-dimethylhexan-1-ol~CCC(C)CC(C)CO~~177	2-methoxy-2,4-dimethyl-pentane~COC(C)(C)CC(C)C	4,5-dimethylhexan-1-ol~CC(C)C(C)CCCO	3,4,4-trimethylpentan-2-ol~CC(O)C(C)C(C)(C)C~~159	4-methyl-3-ethyl-2-pentanol~CCC(C(C)C)C(C)O~~164	3,5-dimethyl-2-hexanol~CC(C)CC(C)C(C)O~~160	3-ethylhexan-1-ol~CCCC(CC)CCO	1-methoxyheptane~CCCCCCCOC~~150	1-methoxy-4,4-dimethyl-pentane~COCCCC(C)(C)C	2-methoxy-2,3-dimethyl-pentane~CCC(C)C(C)(C)OC	3,4-dimethylhexan-1-ol~CCC(C)C(C)CCO	3-ethyl-3-methyl-pentan-1-ol~CCC(C)(CC)CCO	3,4,4-trimethyl-1-pentanol~CC(CCO)C(C)(C)C
C8H18O2	2-butoxybutan-1-ol~CCCCOC(CC)CO~313	di-tert-butyl peroxide~CC(C)(C)OOC(C)(C)C~-40~110	2-(hexyloxy)ethanol~CCCCCCOCCO~-45~208	2-ethyl-1,3-hexanediol~CCCC(O)C(CC)CO~-40~243	dipropyl acetal~CCCOC(C)OCCC~~95	2,5-dimethyl-2,5-hexanediol~CC(C)(O)CCC(C)(C)O~91~233	1-(3-methoxypropoxy)butane~CCCCOCCCOC	1,1-diethoxy-2-methyl-propane~CCOC(OCC)C(C)C~~136	1,8-octanediol~OCCCCCCCCO~60~145	2,2,4-trimethyl-1,3-pentanediol~CC(C)C(O)C(C)(C)CO~55~230	2-methylpentyl cellosolve~CCCC(C)COCCO	2-butan-2-yl-2-methyl-propane-1,3-diol~CCC(C)C(C)(CO)CO~53	1,2-octanediol~CCCCCCC(O)CO~30	1-butoxy-2-ethoxyethane~CCCCOCCOCC~~164	1,1-dimethoxyhexane~CCCCCC(OC)OC~~158	butyl peroxide~CCCCOOCCCC	2-(2-ethylbutoxy)ethanol~CCC(CC)COCCO	1,1-diethoxybutane~CCCC(OCC)OCC~~143	1,1,3,3-tetramethylbutyl hydroperoxide~CC(C)(C)CC(C)(C)OO	1,3-octanediol~CCCCCC(O)CCO~68	2-(1-isopropoxyethoxy)propane~CC(C)OC(C)OC(C)C~~126	3,4-dimethyl-3,4-hexanediol~CCC(C)(O)C(C)(O)CC~53	1,4-diethoxybutane~CCOCCCCOCC	2,4,4-trimethyl-2,3-pentanediol~CC(C)(C)C(O)C(C)(C)O	3,6-octanediol~CCC(O)CCC(O)CC	3-methyl-2-pentanone dimethylacetal~CCC(C)C(C)(OC)OC	1-tert-butoxy-2-ethoxyethane~CCOCCOC(C)(C)C~~148	2,4-octanediol~CCCCC(O)CC(C)O	1,4-octanediol~CCCCC(O)CCCO	2,2-diethoxybutane~CCOC(C)(CC)OCC~~138	4-methyl-2-pentanone dimethylacetal~COC(C)(CC(C)C)OC	2,2-dimethoxy-3,3-dimethyl-butane~COC(C)(OC)C(C)(C)C	2,2,4-trimethylpentane-1,4-diol~CC(C)(O)CC(C)(C)CO	1,2-dipropoxyethane~CCCOCCOCCC~~161	1,1-dimethoxy-3,3-dimethylbutane~COC(CC(C)(C)C)OC	3-methylheptane-2,4-diol~CCCC(O)C(C)C(C)O
C8H18OS	2-hydroxyethylhexyl sulfide~CCCCCCSCCO
C8H18S	dibutyl sulfide~CCCCSCCCC~-75~168	diisobutyl sulfide~CC(C)CSCC(C)C~-105~173	tert-butyl sulfide~CC(C)(C)SC(C)(C)C~-9~152	1-octanethiol~CCCCCCCCS~-49~199	tert-octanethiol~CC(C)(C)CC(C)(C)S~-74~160	heptyl methyl sulfide~CCCCCCCSC	2-octanethiol~CCCCCCC(C)S~-79~64	2-ethyl-1-hexanethiol~CCCCC(CC)CS	2-methylheptane-2-thiol~CCCCCC(C)(C)S	sec-butyl sulfide~CCC(C)SC(C)CC~~167	ethylthiohexane~CCCCCCSCC~~184	pentyl propyl sulfide~CCCCCSCCC~~185	1,1-diethylbutyl hydrosulfide~CCCC(S)(CC)CC
C8H18S2	sec-butyl disulfide~CCC(C)SSC(C)CC	butyl disulfide~CCCCSSCCCC~94~236	di-tert-butyl disulfide~CC(C)(C)SSC(C)(C)C~-2~72	1,8-octanedithiol~SCCCCCCCCS~~270	diisobutyl disulfide~CC(C)CSSCC(C)C~~215	3,8-dithiadecane~CCSCCCCSCC
C8H18SSi	3,3-diethyl-2,4-dimethyl-1,3-thiasiletane~CC[Si]1(CC)C(C)SC1C
C8H18Si2	bis(trimethylsilyl)acetylene~C[Si](C)(C)C#C[Si](C)(C)C~26~134
C8H19N	octodrine~CC(C)CCCC(C)N~~155	ethyldiisopropylamine~CCN(C(C)C)C(C)C~127	octylamine~CCCCCCCCN~0~179	tert-octylamine~CC(C)(C)CC(C)(C)N~178	2-ethylhexylamine~CCCCC(CC)CN~-76~172	2-aminooctane~CCCCCCC(C)N~82~165	dibutylamine~CCCCNCCCC~-62~162	N,1-dimethylhexylamine~CCCCCC(C)NC~~155	diisobutylamine~CC(C)CNCC(C)C~-73~140	di-sec-butylamine~CCC(C)NC(C)CC~~135	di-t-butylamine~CC(C)(C)NC(C)(C)C~~94	diethylbutylamine~CCCCN(CC)CC~~136	N,N-dimethylhexylamine~CCCCCCN(C)C~~147	N-ethylhexylamine~CCCCCCNCC	n-heptylmethylamine~CCCCCCCNC~~168	N-(2-methylpropyl)butan-1-amine~CCCCNCC(C)C	3-amino-2-methylheptane~CCCCC(N)C(C)C	5-methylheptan-3-amine~CCC(C)CC(N)CC	N-methyl-n-propyl-1-butanamine~CCCCN(C)CCC~~138	N-isobutyl-sec-butylamine~CCC(C)NCC(C)C~~152	N,N,3,3-tetramethylbutan-1-amine~CN(C)CCC(C)(C)C	di-n-propylethylamine~CCCN(CC)CCC~~131	N-ethyl-N,3-dimethyl-butan-1-amine~CCN(C)CCC(C)C~~135	N-isopropyl-N-methyl-tert-butylamine~CC(C)N(C)C(C)(C)C
C8H19NO	2-(diisopropylamino)ethanol~CC(C)N(CCO)C(C)C~-39~195	heptaminol~CC(N)CCCC(C)(C)O~~92	2-(hexylamino)ethanol~CCCCCCNCCO~~231	6-dimethylamino-1-hexanol~CN(C)CCCCCCO	2-(dipropylamino)ethanol~CCCN(CCC)CCO~~196
C8H19NS	2-(diisopropylamino)ethanethiol~CC(C)N(CCS)C(C)C
C8H19NSi	trimethylsilylpiperidine~C[Si](C)(C)N1CCCCC1	2-(azetidin-1-yl)ethyl-trimethyl-silane~C[Si](C)(C)CCN1CCC1
C8H19P	di-tert-butylphosphine~CC(C)(C)PC(C)(C)C	diisobutylphosphine~CC(C)CPCC(C)C~-70~171
C8H2	1,3,5,7-octatetrayne~C#CC#CC#CC#C
C8H20N2	2-aminoethyldiisopropylamine~CC(C)N(CCN)C(C)C~110	1,3-bis(dimethylamino)butane~CC(CCN(C)C)N(C)C~126~165	N,N,N'-triethylethylenediamine~CCNCCN(CC)CC	1,8-diaminooctane~NCCCCCCCCN~52~226	N,N'-diisopropylethylenediamine~CC(C)NCCNC(C)C~~170	tetramethylputrescine~CN(C)CCCCN(C)C~174	N,N'-diethyl-N,N'-dimethyl-ethane-1,2-diamine~CCN(C)CCN(C)CC	N',N'-diethyl-N,N-dimethyl-ethane-1,2-diamine~CCN(CC)CCN(C)C~~166	N,N-diethyl-N'-methyl-1,3-propanediamine~CCN(CC)CCCNC	N,N-diisobutylhydrazine~CC(C)CN(N)CC(C)C	1,2-bis(dimethylamino)-2-methylpropane~CN(C)CC(C)(C)N(C)C	N,N'-dimethyl-1,6-hexanediamine~CNCCCCCCNC	1,1-di(isoporpyl)-2,2-dimethylhydrazine~CC(C)N(C(C)C)N(C)C	N,N,N',N',2-pentamethylpropane-1,3-diamine~CC(CN(C)C)CN(C)C~~152	1,1-dibutylhydrazine~CCCCN(N)CCCC	N,N'-diethylbutylenediamine~CCNCCCCNCC	N'-isopropyl-N,N-dimethyl-1,3-propanediamine~CC(C)NCCCN(C)C	n-hexylethylenediamine~CCCCCCNCCN	1,2-dibutylhydrazine~CCCCNNCCCC	tetraethylhydrazine~CCN(CC)N(CC)CC	2,5-dimethylhexane-2,5-diamine~CC(C)(N)CCC(C)(C)N~93~184	6-methylheptan-2-yldiazane~CC(C)CCCC(C)NN	1,2-bis(2-methylpropyl)hydrazine~CC(C)CNNCC(C)C	1,2-dimethyl-1,2-di(propan-2-yl)hydrazine~CC(C)N(C)N(C)C(C)C
C8H20OSi	ethoxytriethylsilane~CCO[Si](CC)(CC)CC	n-pentyloxytrimethylsilane~CCCCCO[Si](C)(C)C
C8H20Si	tetraethylsilane~CC[Si](CC)(CC)CC~-82~153	trimethyl(pentyl)silane~CCCCC[Si](C)(C)C
C8H20Si2	trimethyl(1-trimethylsilylethenyl)silane~C=C([Si](C)(C)C)[Si](C)(C)C	1,2-bis(trimethylsilyl)ethylene~C[Si](C)(C)C=C[Si](C)(C)C
C8H21NSi	N,N-diethyl(trimethylsilylmethyl)amine~CCN(CC)C[Si](C)(C)C	aminopropyldiethylmethylsilane~CC[Si](C)(CC)CCCN~~187	N-(tert-butyldimethylsilyl)dimethylamine~CN(C)[Si](C)(C)C(C)(C)C	butyldimethyl(dimethylamino)silane~CCCC[Si](C)(C)N(C)C
C8H22Si2	trimethyl(2-trimethylsilylethyl)silane~C[Si](C)(C)CC[Si](C)(C)C
C8H4	cubenene~C12=C3C4C1=C1C2C3C14
C8H4N2	phthalonitrile~N#CC1=CC=CC=C1C#N~141~294	terephthalonitrile~N#CC1=CC=C(C#N)C=C1~224~285	isophthalonitrile~N#CC1=CC=CC(C#N)=C1~162
C8H4Si	tetraethynylsilane~C#C[Si](C#C)(C#C)C#C
C8H5NO	benzoyl cyanide~N#CC(=O)C1=CC=CC=C1~32~206	4-cyanobenzaldehyde~N#CC1=CC=C(C=O)C=C1~100	3-cyanobenzaldehyde~N#CC1=CC(C=O)=CC=C1~76~210	2-cyanobenzaldehyde~N#CC1=CC=CC=C1C=O~104
C8H6	phenylacetylene~C#CC1=CC=CC=C1~-45~143	benzocyclobutadiene~C1=CC=C2C=CC2=C1	2,4,6-octatriyne~CC#CC#CC#CC~128	(e),(e)-octa-3,5,7-triene-1-yne~C#CC=CC=CC#C	1,3,5-cyclooctatrien-7-yne~C1#CC=CC=CC=C1
C8H6N2	quinoxaline~C1=CC=C2N=CC=NC2=C1~32~227	phthalazine~C1=CC=C2C=NN=CC2=C1~91~316	quinazoline~C1=CC=C2N=CN=CC2=C1~48~237	1,5-naphthyridine~C1=CN=C2C=CC=NC2=C1~75	cinnoline~C1=CC=C2N=NC=CC2=C1~38~114	1,6-naphthyridine~C1=CN=C2C=CN=CC2=C1~30	1,8-naphthyridine~C1=CN=C2N=CC=CC2=C1~98	2,6-naphthyridine~C1=CC2=CN=CC=C2C=N1~114	1,7-naphthyridine~C1=CN=C2C=NC=CC2=C1~58	2,7-naphthyridine~C1=CC2=CC=NC=C2C=N1~96
C8H6O	benzofuran~C1=CC=C2OC=CC2=C1~-18~172	3-ethynylphenol~C#CC1=CC=CC(O)=C1	2-ethynylphenol~C#CC1=CC=CC=C1O	benzocyclobutenone~O=C1CC2=CC=CC=C12	ethynyloxybenzene~C#COC1=CC=CC=C1~-36	phenyl ketene~O=C=CC1=CC=CC=C1
C8H6O2	o-phthalaldehyde~O=CC1=CC=CC=C1C=O~56	terephthalaldehyde~O=CC1=CC=C(C=O)C=C1~117~246	phthalide~O=C1OCC2=CC=CC=C12~75~292	phenylglyoxal~O=CC(=O)C1=CC=CC=C1~123	benzofuran-3(2H)-one~O=C1COC2=CC=CC=C12~102	2-coumaranone~O=C1CC2=CC=CC=C2O1~50~249	isophthalaldehyde~O=CC1=CC=CC(C=O)=C1~89~246	2-(alpha,beta-epoxyethyl)-5,6-epoxybenzene~C1=CC2=C(C=C1C1CO1)O2	1,4-benzodioxin~C1=CC=C2OC=COC2=C1~~193
C8H6OS	1-benzothiophen-4-ol~OC1=C2C=CSC2=CC=C1~80
C8H6S	1-benzothiophene~C1=CC=C2SC=CC2=C1~31~221	2-benzothiophene~C1=CC2=CSC=C2C=C1~50
C8H6S2	2,2'-bithiophene~C1=CSC(C2=CC=CS2)=C1~31~260	3,3'-bithiophene~C1=CC(C2=CSC=C2)=CS1	2,3'-bithiophene~C1=CSC(C2=CSC=C2)=C1	thieno(3,4-d)thiepin~C1=CC2=CSC=C2C=CS1	1,4-benzodithiin~C1=CC=C2SC=CSC2=C1
C8H7N	phenylacetonitrile~N#CCC1=CC=CC=C1~-22~232	indole~C1=CC=C2NC=CC2=C1~52~254	p-tolunitrile~CC1=CC=C(C#N)C=C1~28~218	m-tolunitrile~CC1=CC(C#N)=CC=C1~-23~215	o-tolunitrile~CC1=CC=CC=C1C#N~-10~205	3-aminophenylacetylene~C#CC1=CC=CC(N)=C1~27	4-ethynylaniline~C#CC1=CC=C(N)C=C1~89	indolizine~C1=CC2=CC=CN2C=C1~75~205	2,4,6-cycloheptatriene-1-carbonitrile~N#CC1C=CC=CC=C1
C8H7NO	oxindole~O=C1CC2=CC=CC=C2N1~128~227	mandelonitrile~N#CC(O)C1=CC=CC=C1~-10~170	4-hydroxybenzyl cyanide~N#CCC1=CC=C(O)C=C1~68~330	p-tolyl isocyanate~CC1=CC=C(N=C=O)C=C1~156~187	4-methoxybenzonitrile~COC1=CC=C(C#N)C=C1~60~256	5-hydroxyindole~OC1=CC=C2NC=CC2=C1~108	3-methoxybenzonitrile~COC1=CC=CC(C#N)=C1~23	o-tolyl isocyanate~CC1=CC=CC=C1N=C=O~~185	m-tolyl isocyanate~CC1=CC(N=C=O)=CC=C1~~196	benzyl isocyanate~O=C=NCC1=CC=CC=C1~260	isoindolin-1-one~O=C1NCC2=CC=CC=C12~151~338	1H-indol-3-ol~OC1=CNC2=CC=CC=C12~86	4-hydroxyindole~OC1=C2C=CNC2=CC=C1~100	2-methoxybenzonitrile~COC1=CC=CC=C1C#N~24~256	2-methylbenzoxazole~CC1=NC2=CC=CC=C2O1~10~200	phenoxyacetonitrile~N#CCOC1=CC=CC=C1	2-methylfuro(2,3-c)pyridine~CC1=CC2=C(C=NC=C2)O1	6-methyl-1,3-benzoxazole~CC1=CC=C2N=COC2=C1	5-methylbenzoxazole~CC1=CC=C2OC=NC2=C1~43	2-(furan-2-yl)-1H-pyrrole~C1=CNC(C2=CC=CO2)=C1
C8H7NS	benzyl isothiocyanate~S=C=NCC1=CC=CC=C1~41~243	benzyl thiocyanate~N#CSCC1=CC=CC=C1~43~232	p-tolyl isothiocyanate~CC1=CC=C(N=C=S)C=C1~26~237	m-tolyl isothiocyanate~CC1=CC(N=C=S)=CC=C1~239~243	o-tolyl isothiocyanate~CC1=CC=CC=C1N=C=S~236~239	(phenylthio)acetonitrile~N#CCSC1=CC=CC=C1	2-methylbenzothiazole~CC1=NC2=CC=CC=C2S1~14~238	4-(methylthio)benzonitrile~CSC1=CC=C(C#N)C=C1~62	2-(methylthio)benzonitrile~CSC1=CC=CC=C1C#N~36	2-(2-thienyl)pyrrole~C1=CNC(C2=CC=CS2)=C1
C8H8	Styrene~C=CC1=CC=CC=C1~-31~145	o-xylylene~C=C1C=CC=CC1=C	cubane~C12C3C4C1C1C2C3C41~130~133	3,6-dimethylidenecyclohexa-1,4-diene~C=C1C=CC(=C)C=C1~~138	benzocyclobutene~C1=CC=C2CCC2=C1	1,5-dihydropentalene~C1=CC2=CCC=C2C1	1-cyclopropylpenta-1,3-diyne~CC#CC#CC1CC1	cyclooctatetraene~C1=CC=CC=CC=C1~-5~140	barrelene~C1=CC2C=CC1C=C2	1,2,3,4-tetramethylidenecyclobutane~C=C1C(=C)C(=C)C1=C	cuneane~C12C3C1C1C4C1C3C24	1,2-dihydropentalene~C1=CC2=CCCC2=C1	cycloocta-1,3-dien-6-yne~C1#CCC=CC=CC1	1,5-cyclooctadiyne~C1#CCCC#CCC1	1,4-dihydropentalene~C1=CC2=C(C=CC2)C1	1-ethynyl-1-prop-1-ynyl-cyclopropane~C#CC1(C#CC)CC1	5-methylcyclohepta-1,2,4,6-tetraene~CC1=CC=C=CC=C1	1,3,7-octatrien-5-yne~C=CC#CC=CC=C	cycloocta-1,5-dien-3-yne~C1#CC=CCCC=C1
C8H8N2	2-amino-4-methylbenzonitrile~CC1=CC(N)=C(C#N)C=C1~60	2-methylbenzimidazole~CC1=NC2=CC=CC=C2N1~178	anilinoacetonitrile~N#CCNC1=CC=CC=C1~47	4-aminobenzyl cyanide~N#CCC1=CC=C(N)C=C1~46~312	5-methylbenzimidazole~CC1=CC=C2N=CNC2=C1~112	5-aminoindole~NC1=CC=C2NC=CC2=C1~132	3-methyl-1H-indazole~CC1=C2C=CC=CC2=NN1	2-(3-aminophenyl)acetonitrile~N#CCC1=CC=CC(N)=C1	5-amino-2-methylbenzonitrile~CC1=C(C#N)C=C(N)C=C1	2-methylimidazo(1,2-a)pyridine~CC1=CN2C=CC=CC2=N1~46	1-methylindazole~CN1N=CC2=CC=CC=C21~~231	5-methyl-1H-indazole~CC1=CC2=C(C=C1)NN=C2~111	1-methylbenzimidazole~CN1C=NC2=CC=CC=C21~66~286	7-methylimidazo(1,2-a)pyridine~CC1=CC2=NC=CN2C=C1	2-methyl-2H-indazole~CN1C=C2C=CC=CC2=N1~~261	methyl(phenyl)cyanamide~CN(C#N)C1=CC=CC=C1~28	5-methylimidazo(1,2-a)pyridine~CC1=CC=CC2=NC=CN12	N-methyl-N'-phenylcarbodiimide~CN=C=NC1=CC=CC=C1	1,1'-bi-1H-pyrrole~C1=CN(N2C=CC=C2)C=C1
C8H8O	styrene oxide~C1=CC=C(C2CO2)C=C1~-36~194	phenylacetaldehyde~O=CCC1=CC=CC=C1~34~202	acetophenone~CC(=O)C1=CC=CC=C1~19~202	p-tolualdehyde~CC1=CC=C(C=O)C=C1~-6~202	4-vinylphenol~C=CC1=CC=C(O)C=C1~72	2-methylbenzaldehyde~CC1=CC=CC=C1C=O~-35~195	3-methylbenzaldehyde~CC1=CC(C=O)=CC=C1~~199	2,3-dihydrobenzofuran~C1=CC=C2OCCC2=C1~-21~187	2-ethenylphenol~C=CC1=CC=CC=C1O~29	phthalan~C1=CC=C2COCC2=C1~~192	3-vinylphenol~C=CC1=CC=CC(O)=C1	(vinyloxy)benzene~C=COC1=CC=CC=C1~~156	2-phenylethenol~OC=CC1=CC=CC=C1	2-methylcyclohepta-2,4,6-trien-1-one~CC1=CC=CC=CC1=O	1-phenylethenol~C=C(O)C1=CC=CC=C1
C8H8O2	phenylacetic acid~O=C(O)CC1=CC=CC=C1~77~268	4'-hydroxyacetophenone~CC(=O)C1=CC=C(O)C=C1~108~148	4-methoxybenzaldehyde~COC1=CC=C(C=O)C=C1~0~255	phlorone~CC1=CC(=O)C(C)=CC1=O~126	1,4-benzodioxane~C1=CC=C2OCCOC2=C1~215	4-methylbenzoic acid~CC1=CC=C(C(=O)O)C=C1~180~275	2'-hydroxyacetophenone~CC(=O)C1=CC=CC=C1O~2~218	2,6-dimethylbenzoquinone~CC1=CC(=O)C=C(C)C1=O~72	3'-hydroxyacetophenone~CC(=O)C1=CC=CC(O)=C1~94~296	methyl benzoate~COC(=O)C1=CC=CC=C1~-12~199	o-anisaldehyde~COC1=CC=CC=C1C=O~38~243	2,3-dimethylquinone~CC1=C(C)C(=O)C=CC1=O~55	benzyl formate~O=COCC1=CC=CC=C1~~203	2-hydroxyacetophenone~O=C(CO)C1=CC=CC=C1~90	m-toluic acid~CC1=CC(C(=O)O)=CC=C1~109~263	o-toluic acid~CC1=CC=CC=C1C(=O)O~103~260	phenyl acetate~CC(=O)OC1=CC=CC=C1~-30~195	3-methoxybenzaldehyde~COC1=CC=CC(C=O)=C1~187~220	furfural acetone~CC(=O)C=CC1=CC=CO1~40~113	2-hydroxy-4-methylbenzaldehyde~CC1=CC(O)=C(C=O)C=C1~60~223	5-methyl-1,3-benzodioxole~CC1=CC2=C(C=C1)OCO2~~194	2-hydroxy-5-methylbenzaldehyde~CC1=CC(C=O)=C(O)C=C1~55~218	2-hydroxy-3-methylbenzaldehyde~CC1=C(O)C(C=O)=CC=C1~17	6,7-dihydro-4(5H)-benzofuranone~O=C1CCCC2=C1C=CO2	2-phenoxyethanal~O=CCOC1=CC=CC=C1~161	4-methyl-tropolone~CC1=CC(=O)C(O)=CC=C1~66	1,3-benzodioxan~C1=CC=C2OCOCC2=C1~12~211	4-hydroxy-3-methylbenzaldehyde~CC1=C(O)C=CC(C=O)=C1~~251	6-methylsalicylaldehyde~CC1=C(C=O)C(O)=CC=C1	3-(2-furyl)-2-methylacrylaldehyde~CC(C=O)=CC1=CC=CO1	1,6-dioxacyclodeca-3,8-diyne~C1#CCOCC#CCOC1
C8H8O3	Methyl salicylate~COC(=O)C1=CC=CC=C1O~-8~223	Vanillin~COC1=C(O)C=CC(C=O)=C1~81~285
C8H8OS	6,7-dihydro-5H-1-benzothiophen-4-one~O=C1CCCC2=C1C=CS2~36	4-(methylthio)benzaldehyde~CSC1=CC=C(C=O)C=C1~6~273	4-(2-thienyl)but-3-en-2-one~CC(=O)C=CC1=CC=CS1~34	phenyl thioacetate~CC(=O)SC1=CC=CC=C1~18~100	cyclopropyl 2-thienyl ketone~O=C(C1=CC=CS1)C1CC1	1-oxa-6-thiacyclodeca-3,8-diyne~C1#CCSCC#CCOC1
C8H8S	2,3-dihydro-1-benzothiophene~C1=CC=C2SCCC2=C1~87~234	phenyl vinyl sulfide~C=CSC1=CC=CC=C1~~200	o-xylylene sulfide~C1=CC=C2CSCC2=C1	1-phenylethanethione~CC(=S)C1=CC=CC=C1
C8H8S2	benzodithiene~C1=CC=C2SCCSC2=C1	1,6-dithiacyclodeca-3,8-diyne~C1#CCSCC#CCSC1
C8H9N	4-aminostyrene~C=CC1=CC=C(N)C=C1~24	N-benzylidenemethylamine~CN=CC1=CC=CC=C1~185	2-methyl-5-vinylpyridine~C=CC1=CN=C(C)C=C1~-12~181	5-norbornene-2-carbonitrile~N#CC1CC2C=CC1C2~13	indoline~C1=CC=C2NCCC2=C1~-21~230	2,3-cyclopentenopyridine~C1=CN=C2CCCC2=C1~117	3-(2-pyridyl)-1-propene~C=CCC1=CC=CC=N1	6,7-dihydro-5H-2-pyrindine~C1=CC2=C(C=N1)CCC2	3-vinylaniline~C=CC1=CC=CC(N)=C1	2-vinylaniline~C=CC1=CC=CC=C1N	1-phenylaziridine~C1=CC=C(N2CC2)C=C1~-21
C8H9NO	acetanilide~CC(=O)NC1=CC=CC=C1~114~292	4'-aminoacetophenone~CC(=O)C1=CC=C(N)C=C1~105~294	2-phenylacetamide~NC(=O)CC1=CC=CC=C1~157~262	3'-aminoacetophenone~CC(=O)C1=CC=CC(N)=C1~98~290	2-aminoacetophenone~NCC(=O)C1=CC=CC=C1~20~251	2'-aminoacetophenone~CC(=O)C1=CC=CC=C1N~20~88	2'-methylformanilide~CC1=CC=CC=C1NC=O~62~288	5-acetyl-2-methylpyridine~CC(=O)C1=CN=C(C)C=C1~18~232	N-methylformanilide~CN(C=O)C1=CC=CC=C1~14~243	4-propionylpyridine~CCC(=O)C1=CC=NC=C1	2-(1-iminoethyl)phenol~CC(=N)C1=CC=CC=C1O~124	4'-methylformanilide~CC1=CC=C(NC=O)C=C1~57	2-acetyl-6-methylpyridine~CC(=O)C1=CC=CC(C)=N1	N-benzylformamide~O=CNCC1=CC=CC=C1~60	4-methylbenzaldehyde oxime~CC1=CC=C(C=NO)C=C1	2-methylbenzamide~CC1=CC=CC=C1C(N)=O~147	N-methylbenzamide~CNC(=O)C1=CC=CC=C1~74~294	acetophenone oxime~CC(=NO)C1=CC=CC=C1~60~245	4-methylbenzamide~CC1=CC=C(C(N)=O)C=C1~162	2-propionylpyridine~CCC(=O)C1=CC=CC=N1~206	3-methylbenzamide~CC1=CC(C(N)=O)=CC=C1~95	N-(3-methylphenyl)formamide~CC1=CC(NC=O)=CC=C1~~290	1,3-dimethyl-2-nitrosobenzene~CC1=CC=CC(C)=C1N=O~142	4,6-dimethylpyridine-2-carbaldehyde~CC1=CC(C)=NC(C=O)=C1~12	1-allyl-2(1H)-pyridinone~C=CCN1C=CC=CC1=O	2,6-dimethylquinoneimine~CC1=CC(=O)C=C(C)C1=N	2-methylbenzaldehyde oxime~CC1=CC=CC=C1C=NO	2-methyl-3-phenyl-1,2-oxaziridine~CN1OC1C1=CC=CC=C1	1-(5-methylpyridin-3-yl)ethanone~CC(=O)C1=CN=CC(C)=C1
C8H9NO2	Acetaminophen~CC(=O)NC1=CC=C(O)C=C1~168~500
C8H9NS	thioacetanilide~CC(=S)NC1=CC=CC=C1~76
C9ClH11	4-ethylbenzyl chloride~CCC1=CC=C(CCl)C=C1~~92	2-chloromesitylene~CC1=CC(C)=C(Cl)C(C)=C1~~205	1-chloro-3-phenylpropane~ClCCCC1=CC=CC=C1~~216	3,4-dimethylbenzyl chloride~CC1=C(C)C=C(CCl)C=C1	(1-chloro-1-methylethyl)benzene~CC(C)(Cl)C1=CC=CC=C1	2,5-dimethylbenzyl chloride~CC1=CC(CCl)=C(C)C=C1~146~224	2,4-dimethylbenzyl chloride~CC1=CC(C)=C(CCl)C=C1~68~233	o-chlorocumene~CC(C)C1=CC=CC=C1Cl~-74~191	4-chlorocumene~CC(C)C1=CC=C(Cl)C=C1~-12~193	m-chlorocumene~CC(C)C1=CC=CC(Cl)=C1	3,5-dimethylbenzyl chloride~CC1=CC(C)=CC(CCl)=C1~~250	(2-chloropropyl)benzene~CC(Cl)CC1=CC=CC=C1	1-chloro-4-propylbenzene~CCCC1=CC=C(Cl)C=C1	1-chloropropan-2-ylbenzene~CC(CCl)C1=CC=CC=C1	o-chloropropylbenzene~CCCC1=CC=CC=C1Cl
C9ClH15	1-chloro-4-nonyne~CCCCC#CCCCCl
C9ClH17	(3-chloropropyl)cyclohexane~ClCCCC1CCCCC1	9-chloronon-1-ene~C=CCCCCCCCCl
C9ClH19	1-chlorononane~CCCCCCCCCCl~-39~204	4-chloro-4-methyloctane~CCCCC(C)(Cl)CCC	3-chloro-3-methyloctane~CCCCCC(C)(Cl)CC	3-chlorononane~CCCCCCC(Cl)CC	2-chlorononane~CCCCCCCC(C)Cl
C9ClH9	(3-chloroprop-1-en-1-yl)benzene~ClCC=CC1=CC=CC=C1~35	4-vinylbenzyl chloride~C=CC1=CC=C(CCl)C=C1	4-chloro-alpha-methylstyrene~C=C(C)C1=CC=C(Cl)C=C1~~89	m-isopropenylchlorobenzene~C=C(C)C1=CC=CC(Cl)=C1	2-chloroprop-1-enylbenzene~CC(Cl)=CC1=CC=CC=C1	1-chloro-4-cyclopropylbenzene~ClC1=CC=C(C2CC2)C=C1	(3-chloroprop-2-enyl)benzene~ClC=CCC1=CC=CC=C1~~211
C9FH11	2-fluoro-1,3,5-trimethylbenzene~CC1=CC(C)=C(F)C(C)=C1~~172	4-fluorocumene~CC(C)C1=CC=C(F)C=C1	2-fluorocumene~CC(C)C1=CC=CC=C1F	1-fluoro-3-isopropylbenzene~CC(C)C1=CC=CC(F)=C1
C9FH19	1-fluorononane~CCCCCCCCCF~1~168
C9FH9	4-fluoro-alpha-methylstyrene~C=C(C)C1=CC=C(F)C=C1
C9H10	methylstyrene~C=C(C)C1=CC=CC=C1~-22~165	1-phenylpropene~CC=CC1=CC=CC=C1~-27~176	allylbenzene~C=CCC1=CC=CC=C1~-40~158	indan~C1=CC=C2CCCC2=C1~-51~178	2-methylstyrene~C=CC1=CC=CC=C1C~-68~170	3-methylstyrene~C=CC1=CC=CC(C)=C1~-86~170	4-methylstyrene~C=CC1=CC=C(C)C=C1~-38~172	cyclopropylbenzene~C1=CC=C(C2CC2)C=C1~-31~172	nona-3,5,7-trien-1-yne~C#CC=CC=CC=CC	methylcyclooctatetraene~CC1=CC=CC=CC=C1
C9H10O	2-phenylpropionaldehyde~CC(C=O)C1=CC=CC=C1~223	cinnamyl alcohol~OCC=CC1=CC=CC=C1~33~250	2-methyl-2-phenyloxirane~CC1(C2=CC=CC=C2)CO1	3'-methylacetophenone~CC(=O)C1=CC=CC(C)=C1~-9~224	4'-methylacetophenone~CC(=O)C1=CC=C(C)C=C1~28~225	2'-methylacetophenone~CC(=O)C1=CC=CC=C1C~108~212	benzenepropanal~O=CCCC1=CC=CC=C1~47~224	chavicol~C=CCC1=CC=C(O)C=C1~16~238	benzyloxirane~C1=CC=C(CC2CO2)C=C1	1-phenylallyl alcohol~C=CC(O)C1=CC=CC=C1	2-allylphenol~C=CCC1=CC=CC=C1O~-6~220	(4-methylphenyl)acetaldehyde~CC1=CC=C(CC=O)C=C1~40~222	1-indanol~OC1CCC2=CC=CC=C21~55~220	allyl phenyl ether~C=CCOC1=CC=CC=C1~90~190	4-(1-propenyl)phenol~CC=CC1=CC=C(O)C=C1~94	4-isopropenylphenol~C=C(C)C1=CC=C(O)C=C1~84~142	propiophenone~CCC(=O)C1=CC=CC=C1~19~217	2-methyl-3-phenyloxirane~CC1OC1C1=CC=CC=C1~~204	4-methoxystyrene~C=CC1=CC=C(OC)C=C1~2~208	2-(2-methylphenyl)ethanal~CC1=CC=CC=C1CC=O~~221	4-ethylbenzaldehyde~CCC1=CC=C(C=O)C=C1~~221	2-vinylanisole~C=CC1=CC=CC=C1OC~29~215	2-indanol~OC1CC2=CC=CC=C2C1~17	2-propenylphenol~CC=CC1=CC=CC=C1O~-6~220	5-indanol~OC1=CC2=C(C=C1)CCC2~58~253	2,4-dimethylbenzaldehyde~CC1=CC(C)=C(C=O)C=C1~-9~218	2,3-dihydro-2-methylbenzofuran~CC1CC2=CC=CC=C2O1~~198	2-ethylbenzaldehyde~CCC1=CC=CC=C1C=O~~209	chroman~C1=CC=C2OCCCC2=C1~-3~216	3,4-dimethylbenzaldehyde~CC1=C(C)C=C(C=O)C=C1~~226	2-methoxyethenylbenzene~COC=CC1=CC=CC=C1~175~212	4-indanol~OC1=C2CCCC2=CC=C1~49~245	isochroman~C1=CC=C2COCCC2=C1~4	2,5-dimethylbenzaldehyde~CC1=CC(C=O)=C(C)C=C1~~220	3,5-dimethylbenzaldehyde~CC1=CC(C)=CC(C=O)=C1~9~221	1-methoxyethenylbenzene~C=C(OC)C1=CC=CC=C1	2,3-dimethylidenenorbornan-7-one~C=C1C(=C)C2CCC1C2=O	1-methoxy-3-vinylbenzene~C=CC1=CC(OC)=CC=C1	2,3-dicyclopropylcycloprop-2-en-1-one~O=C1C(C2CC2)=C1C1CC1
C9H10S	2-methyl-2,3-dihydro-1-benzothiophene~CC1CC2=CC=CC=C2S1	cyclopropyl phenyl sulfide~C1=CC=C(SC2CC2)C=C1	allyl phenyl sulfide~C=CCSC1=CC=CC=C1~-47	(e) phenyl-1-propenylsulfide~CC=CSC1=CC=CC=C1	isothiochroman~C1=CC=C2CSCCC2=C1	thiochroman~C1=CC=C2SCCCC2=C1	1-thiacyclodeca-3,8-diyne~C1#CCSCC#CCCC1
C9H11N	tranylcypromine~NC1CC1C1=CC=CC=C1~44	1-aminoindane~NC1CCC2=CC=CC=C21~~221	2-aminoindan~NC1CC2=CC=CC=C2C1~34~247	1,2,3,4-tetrahydroisoquinoline~C1=CC=C2CNCCC2=C1~-15~232	2-methylindoline~CC1CC2=CC=CC=C2N1~60~116	1,2,3,4-tetrahydroquinoline~C1=CC=C2NCCCC2=C1~17~250	5-ethyl-2-vinylpyridine~C=CC1=NC=C(CC)C=C1	1-methylindoline~CN1CCC2=CC=CC=C21	5-aminoindan~NC1=CC2=C(C=C1)CCC2~38~248	N-allylaniline~C=CCNC1=CC=CC=C1~~219	5,6,7,8-tetrahydroquinoline~C1=CN=C2CCCCC2=C1~-51~224	benzylidene(ethyl)amine~CCN=CC1=CC=CC=C1~195	indan-4-amine~NC1=C2CCCC2=CC=C1~9~235	2-isopropenylaniline~C=C(C)C1=CC=CC=C1N	N-phenylazetidine~C1=CC=C(N2CCC2)C=C1	5,6,7,8-tetrahydroisoquinoline~C1=CC2=C(C=N1)CCCC2~146~218	N-(4-methylphenyl)aziridine~CC1=CC=C(N2CC2)C=C1	4-prop-1-en-2-ylaniline~C=C(C)C1=CC=C(N)C=C1	N-(2,6-dimethylphenyl)methanimine~C=NC1=C(C)C=CC=C1C
C9H12	cumene~CC(C)C1=CC=CC=C1~-96~152	5-ethylidene-2-norbornene~CC=C1CC2C=CC1C2~-80~148	5-vinyl-2-norbornene~C=CC1CC2C=CC1C2~-80~141	1,2,3-trimethylbenzene~CC1=CC=CC(C)=C1C~-25~176	2-ethyltoluene~CCC1=CC=CC=C1C~-81~165	1,2,4-trimethylbenzene~CC1=CC(C)=C(C)C=C1~-44~169	3a,4,7,7a-tetrahydroindene~C1=CCC2CC=CC2C1	propylbenzene~CCCC1=CC=CC=C1~-100~159	mesitylene~CC1=CC(C)=CC(C)=C1~-45~165	3-ethyltoluene~CCC1=CC=CC(C)=C1~-96~161	4-ethyltoluene~CCC1=CC=C(C)C=C1~-63~162	2,3,4,7-tetrahydro-1H-indene~C1=CCC2=C(C1)CCC2~-35~178	triasterane~C1C2C3CC4C1C4CC23	1-cyclopropylpropa-1,2-dienylcyclopropane~C=C=C(C1CC1)C1CC1	7-ethyl-1,3,5-cycloheptatriene~CCC1C=CC=CC=C1	prop-2-ynylidenecyclohexane~C#CC=C1CCCCC1	3,3-dimethyl-6-methylidene-1,4-cyclohexadiene~C=C1C=CC(C)(C)C=C1	cis,cis,cis-cyclononatriene~C1=CCC=CCC=CC1	1,8-nonadiyne~C#CCCCCCC#C~-27~165	tetravinylmethane~C=CC(C=C)(C=C)C=C	4,4-dimethyl-1,2,5,6-heptatriene~C=C=CC(C)(C)C=C=C	2,7-nonadiyne~CC#CCCCC#CC~4~180
C9H12O	1-phenyl-1-propanol~CCC(O)C1=CC=CC=C1~~219	1-(4-methylphenyl)ethanol~CC1=CC=C(C(C)O)C=C1~~215	2-phenyl-1-propanol~CC(CO)C1=CC=CC=C1~126	2-phenyl-2-propanol~CC(C)(O)C1=CC=CC=C1~37~202	benzenepropanol~OCCCC1=CC=CC=C1~-18~241	1-phenyl-2-propanol~CC(O)CC1=CC=CC=C1~66~125	2-isopropylphenol~CC(C)C1=CC=CC=C1O~17~214	4-isopropylphenol~CC(C)C1=CC=C(O)C=C1~62~228	2,4,6-trimethylphenol~CC1=CC(C)=C(O)C(C)=C1~72~221	2-phenylethyl methyl ether~COCCC1=CC=CC=C1~~192	3-isopropylphenol~CC(C)C1=CC=CC(O)=C1~26~230	2,3,4-trimethylphenol~CC1=C(C)C(C)=C(O)C=C1~81~236	5-acetyl-2-norbornene~CC(=O)C1CC2C=CC1C2	2-(4-methylphenyl)ethanol~CC1=CC=C(CCO)C=C1~~240	2-methylphenethyl alcohol~CC1=CC=CC=C1CCO~1~244	benzyl ethyl ether~CCOCC1=CC=CC=C1~~188	4-propylphenol~CCCC1=CC=C(O)C=C1~22~232	m-ethoxytoluene~CCOC1=CC=CC(C)=C1~~192	3-methylphenethyl alcohol~CC1=CC(CCO)=CC=C1~~243	3,4,5-trimethylphenol~CC1=CC(O)=CC(C)=C1C~108~249	2-propylphenol~CCCC1=CC=CC=C1O~7~221	isopropoxybenzene~CC(C)OC1=CC=CC=C1~-33~180	2-ethylanisole~CCC1=CC=CC=C1OC	2,3,5-trimethylphenol~CC1=CC(C)=C(C)C(O)=C1~95~235	4-ethylbenzyl alcohol~CCC1=CC=C(CO)C=C1~86	4-methylphenetole~CCOC1=CC=C(C)C=C1~140~195	6-exo-vinyl-5-endo-norbornenol~C=CC1(O)CC2C=CC1C2	propoxybenzene~CCCOC1=CC=CC=C1~-28~190	2,3,6-trimethylphenol~CC1=C(C)C(O)=C(C)C=C1~63~226	3,4-dimethylbenzyl alcohol~CC1=C(C)C=C(CO)C=C1~62~220	3,5-dimethylbenzyl alcohol~CC1=CC(C)=CC(CO)=C1~~220	4-ethylanisole~CCC1=CC=C(OC)C=C1~~196	2,3-dimethylanisole~COC1=CC=CC(C)=C1C~29~199	1-(methoxymethyl)-4-methylbenzene~COCC1=CC=C(C)C=C1	3,4-dimethylanisole~COC1=CC(C)=C(C)C=C1~~202	3-ethyl-5-methylphenol~CCC1=CC(C)=CC(O)=C1~52~236	1-methoxyethylbenzene~COC(C)C1=CC=CC=C1~174	3-propylphenol~CCCC1=CC=CC(O)=C1~26~228	2,5-dimethylanisole~COC1=C(C)C=CC(C)=C1~91~194	2,4-dimethylanisole~COC1=C(C)C=C(C)C=C1~165~192	2-ethyl-5-methyl-phenol~CCC1=C(O)C=C(C)C=C1~44~225	2,6-dimethylanisole~COC1=C(C)C=CC=C1C~~183	2,4,6-nonatrienal~CCC=CC=CC=CC=O	2,5-dimethylbenzyl alcohol~CC1=CC(CO)=C(C)C=C1~41~233	(2,3-dimethylphenyl)methanol~CC1=C(C)C(CO)=CC=C1~64~125	1-(3-methylphenyl)ethanol~CC1=CC(C(C)O)=CC=C1	1-(2-methylphenyl)ethanol~CC1=CC=CC=C1C(C)O	2,4-dimethylbenzyl alcohol~CC1=CC(C)=C(CO)C=C1~22~232	3,5-dimethylanisole~COC1=CC(C)=CC(C)=C1~~194	4-ethyl-3-methyl-phenol~CCC1=C(C)C=C(O)C=C1~28~229	2-ethyl-4-methyl-phenol~CCC1=C(O)C=CC(C)=C1~26~217	(3-ethylphenyl)methanol~CCC1=CC(CO)=CC=C1	2-ethyl-6-methylphenol~CCC1=CC=CC(C)=C1O~140~213	2,4,5-trimethylphenol~CC1=CC(C)=C(O)C=C1C~72~233	2-methylphenetole~CCOC1=CC=CC=C1C~184	4-ethyl-2-methyl-phenol~CCC1=CC(C)=C(O)C=C1~~222	5-ethyl-2-methylphenol~CCC1=CC(O)=C(C)C=C1~11~224	5-vinylnorbornene-2,3-oxide~C=CC1CC2CC1C1OC21	1-ethyl-3-methoxybenzene~CCC1=CC(OC)=CC=C1	3-ethyl-4-methylphenol~CCC1=C(C)C=CC(O)=C1~33~234	3-ethyl-2-methylphenol~CCC1=CC=CC(O)=C1C~67~224
C9H12S	4-isopropylbenzenethiol~CC(C)C1=CC=C(S)C=C1	(propylthio)benzene~CCCSC1=CC=CC=C1~-45~219	benzyl ethyl sulfide~CCSCC1=CC=CC=C1~117~219	2-isopropylbenzenethiol~CC(C)C1=CC=CC=C1S~~220	ethyl p-tolyl sulfide~CCSC1=CC=C(C)C=C1~~220	(isopropylthio)benzene~CC(C)SC1=CC=CC=C1~~208	benzenepropanethiol~SCCCC1=CC=CC=C1	ethyl m-tolyl sulfide~CCSC1=CC=CC(C)=C1
C9H13N	N,N-dimethylbenzylamine~CN(C)CC1=CC=CC=C1~-75~179	2-phenylpropylamine~CC(CN)C1=CC=CC=C1~~210	N-methylphenethylamine~CNCCC1=CC=CC=C1~~206	4-isopropylaniline~CC(C)C1=CC=C(N)C=C1~164~228	N,N-dimethyl-p-toluidine~CC1=CC=C(N(C)C)C=C1~114~211	N,N-dimethyl-m-toluidine~CC1=CC(N(C)C)=CC=C1~72~194	N,N-dimethyl-o-toluidine~CC1=CC=CC=C1N(C)C~-61~185	pseudocumidine~CC1=CC(C)=C(N)C=C1C~68~234	2-isopropylaniline~CC(C)C1=CC=CC=C1N~278	3-phenylpropylamine~NCCCC1=CC=CC=C1~~221	2,4,6-trimethylaniline~CC1=CC(C)=C(N)C(C)=C1~-5~232	2-propylaniline~CCCC1=CC=CC=C1N~~226	N-ethyl-o-toluidine~CCNC1=CC=CC=C1C~-15~216	N-ethyl-m-toluidine~CCNC1=CC=CC(C)=C1~~221	1-phenylpropan-1-amine~CCC(N)C1=CC=CC=C1	4-propylaniline~CCCC1=CC=C(N)C=C1~114~229	N-ethyl-p-toluidine~CCNC1=CC=C(C)C=C1~~217	cumylamine~CC(C)(N)C1=CC=CC=C1~130~196	N-isopropylaniline~CC(C)NC1=CC=CC=C1~-10~203	2-ethyl-6-methylaniline~CCC1=CC=CC(C)=C1N~-33~231	N-ethylbenzylamine~CCNCC1=CC=CC=C1~82~194	3,4-dimethylbenzylamine~CC1=C(C)C=C(CN)C=C1	4-methylphenethylamine~CC1=CC=C(CCN)C=C1~~214	2-methylphenethylamine~CC1=CC=CC=C1CCN~~227	1-(4-methylphenyl)ethylamine~CC1=CC=C(C(C)N)C=C1	2,4-dimethylbenzylamine~CC1=CC(C)=C(CN)C=C1~215~219	3-methylphenethylamine~CC1=CC(CCN)=CC=C1~170	N-ethyl-N-methylaniline~CCN(C)C1=CC=CC=C1~~204	4-tert-butylpyridine~CC(C)(C)C1=CC=NC=C1~-40~197	3-isobutylpyridine~CC(C)CC1=CC=CN=C1~114	2,5-dimethylbenzylamine~CC1=CC(CN)=C(C)C=C1	2-tert-butylpyridine~CC(C)(C)C1=CC=CC=N1~-33	N-methyl-1-phenyl-ethanamine~CNC(C)C1=CC=CC=C1	3-butylpyridine~CCCCC1=CC=CN=C1~~206	2-ethyl-3,5-dimethylpyridine~CCC1=C(C)C=C(C)C=N1~72~198	2-ethyl-4,6-dimethyl-pyridine~CCC1=CC(C)=CC(C)=N1	3-tert-butylpyridine~CC(C)(C)C1=CC=CN=C1~-43	n-propylaniline~CCCNC1=CC=CC=C1~76~220	2-butylpyridine~CCCCC1=CC=CC=N1~97~192	3-sec-butylpyridine~CCC(C)C1=CC=CN=C1	2,6-dimethyl-4-ethylpyridine~CCC1=CC(C)=NC(C)=C1	3-ethyl-2,6-dimethyl-pyridine~CCC1=C(C)N=C(C)C=C1	N,2,6-trimethylaniline~CNC1=C(C)C=CC=C1C~~206	4-butylpyridine~CCCCC1=CC=NC=C1	6-ethyl-2,3-dimethylpyridine~CCC1=NC(C)=C(C)C=C1~~186	2,3,4,6-tetramethylpyridine~CC1=CC(C)=C(C)C(C)=N1~~203	2,4-dimethylcyclohex-3-ene-1-carbonitrile~CC1=CC(C)C(C#N)CC1	2,6-diethylpyridine~CCC1=CC=CC(CC)=N1	2,4-diethylpyridine~CCC1=CC(CC)=NC=C1	2,3,5,6-tetramethylpyridine~CC1=CC(C)=C(C)N=C1C~82~198	2,3,4,5-tetramethylpyridine~CC1=C(C)C(C)=C(C)N=C1~~232	propyldi-2-proynylamine~C#CCN(CC#C)CCC	2,5-diethylpyridine~CCC1=CN=C(CC)C=C1
C9H13NO3	Adrenaline~CNCC(O)C1=CC(O)=C(O)C=C1~212
C9H14	3-cyclohexyl-1-propyne~C#CCC1CCCCC1~~158	4-ethenyl-1-methylcyclohexene~C=CC1CC=C(C)CC1~~152	1-allyl-1-cyclohexene~C=CCC1=CCCCC1~~159	6-ethyl-2-norbornene~CCC1CC2C=CC1C2~~144	santene~CC1=C(C)C2CCC1C2~124~140	1,2,3,4-tetramethylcyclopenta-1,3-diene~CC1=C(C)C(C)=C(C)C1	3-methyl-1-(1-methylethyl)-1,3-cyclopentadiene~CC1=CCC(C(C)C)=C1~~148	allylidenecyclohexane~C=CC=C1CCCCC1	3-allylcyclohexene~C=CCC1C=CCCC1	prop-1-enylidenecyclohexane~CC=C=C1CCCCC1	2,3,4,5,6,7-hexahydro-1H-indene~C1CCC2=C(C1)CCC2	2-methyl-1-octen-3-yne~C=C(C)C#CCCCC	1-buta-1,2-dienyl-1-ethyl-cyclopropane~CC=C=CC1(CC)CC1	cyclonona-1,5-diene~C1=CCCCC=CCC1	1,2-cyclononadiene~C1=CCCCCCCC=1	1,4-cyclononadiene~C1=CCCCCC=CC1	bicyclo(4,2,1)non-3-ene~C1=CCC2CCC(C1)C2	1-cyclohexyl-1-propyne~CC#CC1CCCCC1	1-nonen-4-yne~C=CCC#CCCCC	1,4,5,5-tetramethylcyclopentadiene~CC1=CC=C(C)C1(C)C~~125	cyclononyne~C1#CCCCCCCC1~~178	4-methyl-3-propan-2-yl-pent-3-en-1-yne~C#CC(=C(C)C)C(C)C	5-ethylhept-4-en-2-yne~CC#CC=C(CC)CC	1-nonen-3-yne~C=CC#CCCCCC	1-ethenyl-2-methyl-cyclohexene~C=CC1=C(C)CCCC1~~157	2,6-dimethylhepta-1,3,6-triene~C=C(C)C=CCC(=C)C
C9H14O	isophorone~CC1=CC(=O)CC(C)(C)C1~-8~215	violet leaf aldehyde~CCC=CCCC=CC=O~157	nopinone~CC1(C)C2CCC(=O)C1C2~~95	2,6-dimethyl-2,5-heptadien-4-one~CC(C)=CC(=O)C=C(C)C~26~197	crypton~CC(C)C1C=CC(=O)CC1	4-acetyl-1-methyl-1-cyclohexene~CC(=O)C1CC=C(C)CC1~~88	2,3,3a,4,5,6,7,7a-octahydroinden-1-one~O=C1CCC2CCCCC12	2-allylcyclohexanone~C=CCC1CCCCC1=O	nonadienal~CCCCC=CC=CC=O	2,5-divinyltetrahydropyran~C=CC1CCC(C=C)OC1	sabinaketone~CC(C)C12CCC(=O)C1C2	1,3,3a,4,5,6,7,7a-octahydroinden-2-one~O=C1CC2CCCCC2C1	1-cyclohexenyl-2-propanone~CC(=O)CC1=CCCCC1	2-pentylfuran~CCCCCC1=CC=CO1	2,3,4,5-tetramethylcyclopent-2-en-1-one~CC1=C(C)C(C)C(C)C1=O	3-cyclohexene-1-propanal~O=CCCC1CC=CCC1	4,4,6-trimethylcyclohex-2-en-1-one~CC1CC(C)(C)C=CC1=O	3-methyl-2-isopropyl-2-cyclopenten-1-one~CC1=C(C(C)C)C(=O)CC1	2-oxaadamantane~C1C2CC3CC1CC(C2)O3~225	cyclohexylideneacetone~CC(=O)C=C1CCCCC1	2,4,4-trimethylcyclohex-2-en-1-one~CC1=CC(C)(C)CCC1=O~158~195	1-(1-butynyl)cyclopentanol~CCC#CC1(O)CCCC1	2-propan-2-ylidenecyclohexan-1-one~CC(C)=C1CCCCC1=O	3,4,4-trimethylcyclohex-2-en-1-one~CC1=CC(=O)CCC1(C)C~~217	2,6,6-trimethyl-2-cyclohexenone~CC1=CCCC(C)(C)C1=O	2,5,6-trimethylcyclohex-2-en-1-one~CC1=CCC(C)C(C)C1=O	1-ethynyl-1-cycloheptanol~C#CC1(O)CCCCCC1~14	3,6,6-trimethylcyclohex-2-en-1-one~CC1=CC(=O)C(C)(C)CC1	2-tert-butyl-4-methyl-furan~CC1=COC(C(C)(C)C)=C1~~146	3,6-dimethylhept-6-en-4-yn-3-ol~C=C(C)C#CC(C)(O)CC	2,6-dimethylhepta-1,5-dien-4-one~C=C(C)CC(=O)C=C(C)C~~183	1-isopropoxy-1,4-cyclohexadiene~CC(C)OC1=CCC=CC1	4-methoxy-2,6-dimethyl-1,4-cyclohexadiene~COC1=CC(C)C=C(C)C1	1-methoxy-5-methyl-3-methylenecyclohexene~C=C1C=C(OC)CC(C)C1	2-isopropoxy-1,3-cyclohexadiene~CC(C)OC1=CCCC=C1	3-methoxy-1,5-dimethyl-1,3-cyclohexadiene~COC1=CC(C)CC(C)=C1	3,4,6-trimethylcyclohex-2-en-1-one~CC1=CC(=O)C(C)CC1C	4-cyclopentylbut-3-yn-2-ol~CC(O)C#CC1CCCC1
C9H14S	2-pentylthiophene~CCCCCC1=CC=CS1~-59	2-(3-methylbutyl)thiophene~CC(C)CCC1=CC=CS1	2-thiaadamantane~C1C2CC3CC1CC(C2)S3~324
C9H14Si	phenyltrimethylsilane~C[Si](C)(C)C1=CC=CC=C1~168~170	dimethyl-(4-methylphenyl)silane~CC1=CC=C([SiH](C)C)C=C1
C9H15N	cyclopentenylpyrrolidine~C1=C(N2CCCC2)CCC1	triallylamine~C=CCN(CC=C)CC=C~94~150	3-ethyl-2,4,5-trimethyl-1H-pyrrole~CCC1=C(C)NC(C)=C1C~66~214	1-azetidinocyclohexene~C1=C(N2CCC2)CCCC1	nonenenitrile~CCC=CCCCCC#N
C9H15P	triallylphosphine~C=CCP(CC=C)CC=C
C9H16	2,3,3a,4,5,6,7,7a-octahydro-1H-indene~C1CCC2CCCC2C1~-44~164	allylcyclohexane~C=CCC1CCCCC1~330	3,5,5-trimethylcyclohexene~CC1C=CCC(C)(C)C1~-92~134	5-ethylnorbornane~CCC1CC2CCC1C2	1,3,5-trimethylcyclohexene~CC1=CC(C)CC(C)C1~~141	3,3,5-trimethylcyclohexene~CC1CC=CC(C)(C)C1~-85~131	1,3-dimethyl-2-methylenecyclohexane~C=C1C(C)CCCC1C	7,7-dimethylnorbornane~CC1(C)C2CCC1CC2~90	3-nonyne~CCC#CCCCCC~~157	3-methylene-1-octene~C=CC(=C)CCCCC~~148	1-nonyne~C#CCCCCCCC~-50~151	2,4-nonadiene~CC=CC=CCCCC	1,5,5-trimethylcyclohexene~CC1=CCCC(C)(C)C1~~138	1-propylcyclohexene~CCCC1=CCCCC1~~156	2-nonyne~CC#CCCCCCC~~159	4-nonyne~CCCC#CCCCC~~65	7-methyl-3-octyne~CCC#CCCC(C)C	2,6-dimethyl-1,6-heptadiene~C=C(C)CCCC(=C)C	1,2,4,4-tetramethylcyclopentene~CC1=C(C)CC(C)(C)C1	1-isopropyl-1-cyclohexene~CC(C)C1=CCCCC1~~153	1,3-nonadiene~C=CC=CCCCCC	3-ethyl-2-methyl-1,3-hexadien~C=C(C)C(=CCC)CC	cyclononene~C1=CCCCCCCC1~~168	3-butylcyclopentene~CCCCC1C=CCC1~~152	2,7-nonadiene~CC=CCCCC=CC~~151	7-methyl-3,4-octadiene~CCC=C=CCC(C)C	1-isobutyl-1-cyclopentene~CC(C)CC1=CCCC1	3-methylcyclooctene~CC1C=CCCCCC1	3,3,5,5-tetramethylcyclopentene~CC1(C)C=CC(C)(C)C1~-64~107	7-methyl-1,6-octadiene~C=CCCCC=C(C)C~~144	2,6-dimethyl-1,3-heptadiene~C=C(C)C=CCC(C)C~~141	2,6-dimethyl-1,5-heptadiene~C=C(C)CCC=C(C)C~-70~143	1-ethyl-2-methyl-cyclohexene~CCC1=C(C)CCCC1~~157	4,4,5-trimethylhex-2-yne~CC#CC(C)(C)C(C)C	1-butylcyclopentene~CCCCC1=CCCC1~~155	methylenecyclooctane~C=C1CCCCCCC1~~155	3-propylcyclohexene~CCCC1C=CCCC1	propan-2-ylidenecyclohexane~CC(C)=C1CCCCC1~~162	ethylidenecycloheptane~CC=C1CCCCCC1	cyclopropylcyclohexane~C1CCC(C2CC2)CC1~~172	4,4-dimethylhept-2-yne~CC#CC(C)(C)CCC	2-methyloct-3-yne~CCCCC#CC(C)C~~144	1,2-dimethyl-1-cycloheptene~CC1=C(C)CCCCC1~~159	3-isobutyl-1-cyclopentene~CC(C)CC1C=CCC1~~144	2,6-dimethyl-2,5-heptadiene~CC(C)=CCC=C(C)C	3-ethyl-2-methyl-1,5-hexadiene~C=CCC(CC)C(=C)C	4-methyl-3,5-octadiene~CCC=CC(C)=CCC	5,5-dimethyl-3-heptyne~CCC#CC(C)(C)CC	1,8-nonadiene~C=CCCCCCC=C~-21~141	1-methyl-1-cyclooctene~CC1=CCCCCCC1	1,4,4-trimethylcyclohexene~CC1=CCC(C)(C)CC1~~140	4-propylcyclohexene~CCCC1CC=CCC1	2,6-dimethyl-3-heptyne~CC(C)C#CCC(C)C~~133	1,2-nonadiene~C=C=CCCCCCC	1-ethyl-4-methylcyclohexene~CCC1=CCC(C)CC1~~151	7-methyl-2,4-octadiene~CC=CC=CCC(C)C~~149	1,4,5-trimethylcyclohexene~CC1=CCC(C)C(C)C1~-88~148	2,4-dimethyl-2,4-heptadiene~CCC=C(C)C=C(C)C	3,5-dimethyl-2,4-heptadiene~CC=C(C)C=C(C)CC
C9H16O	2,2,6-trimethylcyclohexanone~CC1CCCC(C)(C)C1=O~-32~178	2-nonenal~CCCCCCC=CC=O~~101	2,6-dimethyl-5-heptenal~CC(C)=CCCC(C)C=O	2-nonen-4-one~CC=CC(=O)CCCCC	3,3,5-trimethylcyclohexanone~CC1CC(=O)CC(C)(C)C1~180~189	4-isopropylcyclohexanone~CC(C)C1CCC(=O)CC1~~214	2,6-nonadien-1-ol~CCC=CCCC=CCO	1-allylcyclohexanol~C=CCC1(O)CCCCC1~~190	2-propylcyclohexanone~CCCC1CCCCC1=O~134~197	cyclohexylacetone~CC(=O)CC1CCCCC1~116~199	2-isopropylcyclohexanone~CC(C)C1CCCCC1=O~72	isophorol~CC1=CC(O)CC(C)(C)C1	6-methyloct-5-en-2-one~CCC(C)=CCCC(C)=O	3-methyl norcamphane-2-methanol~CC1C2CCC(C2)C1CO	nona-3,6-dien-1-ol~CCC=CCC=CCCO	ethyl cyclohexyl ketone~CCC(=O)C1CCCCC1~~196	4-propylcyclohexanone~CCCC1CCC(=O)CC1~~212	non-6-enal~CCC=CCCCCC=O	3-nonen-2-one~CCCCCC=CC(C)=O	cyclohexanepropanal~O=CCCC1CCCCC1	2-butylcyclopentanone~CCCCC1CCCC1=O~~197	2,2,5,5-tetramethylcyclopentanone~CC1(C)CCC(C)(C)C1=O	cyclooctanecarbaldehyde~O=CC1CCCCCCC1	3,6-dimethyl-1-heptyn-3-ol~C#CC(C)(O)CCC(C)C	2-cyclohexylpropanal~CC(C=O)C1CCCCC1	3,6-dimethylhept-5-en-2-one~CC(=O)C(C)CC=C(C)C	2,4,4-trimethylcyclohexanone~CC1CC(C)(C)CCC1=O~~190	3-tert-butylcyclopentan-1-one~CC(C)(C)C1CCC(=O)C1~-10~210	5,6-dimethylhept-5-en-2-one~CC(=O)CCC(C)=C(C)C~~188	3-methyloct-1-yn-3-ol~C#CC(C)(O)CCCCC~~174	nona-3,5-dien-1-ol~CCCC=CC=CCCO	3-nonyn-1-ol~CCCCCC#CCCO~~103	1-(4-methylcyclohexyl)ethanone~CC(=O)C1CCC(C)CC1	2-methyl-5-octyn-4-ol~CCC#CC(O)CC(C)C	4-methyl-2-octyn-4-ol~CC#CC(C)(O)CCCC	2,5-diethyl cyclopentanone~CCC1CCC(CC)C1=O	1-(1-methyl-cyclohexyl)-ethanone~CC(=O)C1(C)CCCCC1	8-nonen-2-one~C=CCCCCCC(C)=O	2-nonyn-1-ol~CCCCCCC#CCO	2,6-dimethylhept-4-en-3-one~CC(C)C=CC(=O)C(C)C~~189	2,3,6-trimethylcyclohexan-1-one~CC1CCC(C)C(C)C1=O~184~191	4-methyl-2-prop-1-en-2-yloxy-pent-2-ene~C=C(C)OC(C)=CC(C)C	3-isopropyl-4-methyl-1-pentyn-3-ol~C#CC(O)(C(C)C)C(C)C~~163	4-methyloct-1-yn-4-ol~C#CCC(C)(O)CCCC	1-nonyn-3-ol~C#CC(O)CCCCCC	1-cyclohexyl-2-propen-1-ol~C=CC(O)C1CCCCC1	2,6-dimethyl-1,6-heptadien-4-ol~C=C(C)CC(O)CC(=C)C	5-nonyn-3-ol~CCCC#CCC(O)CC	2-(2-methylvinyloxy)-4-methyl-1-pentene~C=C(C)OC(=C)CC(C)C	cyclononanone~O=C1CCCCCCCC1~32~220	5-ethylhept-3-en-2-one~CCC(C=CC(C)=O)CC	2,4-dimethyl-2,6-heptadien-1-ol~C=CCC(C)C=C(C)CO	7-methyl-5-octen-4-one~CCCC(=O)C=CC(C)C
C9H17N	decahydroquinoline~C1CCC2NCCCC2C1~46~208	nonanenitrile~CCCCCCCCC#N~-49~225	allylcyclohexylamine~C=CCNC1CCCCC1	1-(2-methylprop-1-enyl)piperidine~CC(C)=CN1CCCCC1	propargyldipropylamine~C#CCN(CCC)CCC	2,2-pentamethylenepyrrolidine~C1CCC2(CC1)CCCN2	isononanenitrile~CC(C)CCCCCC#N	N-cyclohexyl acetonimine~CC(C)=NC1CCCCC1	3,7a-h-cis-5,8-h-3,5-dimethylpyrrolizidine~CC1CCC2CCC(C)N12	1-diethylamino-2-pentyne~CCC#CCN(CC)CC	1-(but-2-enyl)piperidine~CC=CCN1CCCCC1	1-pent-2-enylpyrrolidine~CCC=CCN1CCCC1	4-ethylquinuclidine~CCC12CCN(CC1)CC2	3-ethylheptanenitrile~CCCCC(CC)CC#N	N,N-bis(prop-2-enyl)propan-2-amine~C=CCN(CC=C)C(C)C	1-(1-butenyl)piperidine~CCC=CN1CCCCC1
C9H18	1,3,5-trimethylcyclohexane~CC1CC(C)CC(C)C1~-107~138	1-ethyl-4-methylcyclohexane~CCC1CCC(C)CC1~~147	1,2,3-trimethylcyclohexane~CC1CCCC(C)C1C~-86~142	1,2,4-trimethylcyclohexane~CC1CCC(C)C(C)C1~-86~140	isopropylcyclohexane~CC(C)C1CCCCC1~-90~154	1-nonene~C=CCCCCCCC~-81~147	1-ethyl-3-methylcyclohexane~CCC1CCCC(C)C1~~149	1-ethyl-2-methylcyclohexane~CCC1CCCCC1C~~151	2-nonene~CC=CCCCCCC~~147	4-nonene~CCCC=CCCCC~~145	1,1,2-trimethylcyclohexane~CC1CCCCC1(C)C	3-nonene~CCC=CCCCCC~~148	1-methyl-2-propylcyclopentane~CCCC1CCCC1C~-105~153	cyclogeraniolane~CC1CCCC(C)(C)C1~-68~137	1,1,3,4-tetramethylcyclopentane~CC1CC(C)(C)CC1C~-93~122	1-methyl-1-ethylcyclohexane~CCC1(C)CCCCC1~~152	isobutylcyclopentane~CC(C)CC1CCCC1~-115~148	1,2,3,4-tetramethylcyclopentane~CC1CC(C)C(C)C1C	propylcyclohexane~CCCC1CCCCC1~-95~157	2,3-dimethyl-2-heptene~CCCCC(C)=C(C)C~-108~145	2-methyloct-4-ene~CCCC=CCC(C)C	1,1,4-trimethylcyclohexane~CC1CCC(C)(C)CC1~~135	3,5,5-trimethyl-1-hexene~C=CC(C)CC(C)(C)C~~119	2,4-dimethyl-1-heptene~C=C(C)CC(C)CCC	1,1,3,3-tetramethylcyclopentane~CC1(C)CCC(C)(C)C1~-88~118	2-cyclopropylhexane~CCCCC(C)C1CC1~-98~143	1-methyl-3-propan-2-yl-cyclopentane~CC1CCC(C(C)C)C1	2-methyl-1-octene~C=C(C)CCCCCC~-78~144	2,6-dimethyl-1-heptene~C=C(C)CCCC(C)C~~142	1,2-dimethylcycloheptane~CC1CCCCCC1C	2-methyl-2-octene~CCCCCC=C(C)C~~145	2,2,4-trimethylhex-3-ene~CCC(C)=CC(C)(C)C	4-methyloct-1-ene~C=CCC(C)CCCC	3,5-dimethyl-3-heptene~CCC(C)=CC(C)CC	1,3-diethylcyclopentane~CCC1CCC(CC)C1	2-methyl-3-octene~CCCCC=CC(C)C	1,2-diethyl cyclopentane~CCC1CCCC1CC~-96~148	1,1,2,2-tetramethylcyclopentane~CC1(C)CCCC1(C)C	butylcyclopentane~CCCCC1CCCC1~-108~156	7-methyl-1-octene~C=CCCCCC(C)C~~139	methylcyclooctane~CC1CCCCCCC1~15	2-ethyl-1,1-dimethylcyclopentane~CCC1CCCC1(C)C	cyclononane~C1CCCCCCCC1~11~173	1,3-dimethylcycloheptane~CC1CCCCC(C)C1	1-methyl-cis-3-propylcyclopentane~CCCC1CCC(C)C1~~148	2,6-dimethyl-2-heptene~CC(C)=CCCC(C)C~~136	3-ethyl-1,1-dimethylcyclopentane~CCC1CCC(C)(C)C1	3,4-dimethylhept-3-ene~CCCC(C)=C(C)CC	1-cis-2-methylisopropylcyclopentane~CC(C)C1CCCC1C	2,3,4,4-tetramethyl-1-pentene~C=C(C)C(C)C(C)(C)C~~130	2,2-dimethyl-3-heptene~CCCC=CC(C)(C)C	2,6-dimethyl-3-heptene~CC(C)C=CCC(C)C~~114	ethylcycloheptane~CCC1CCCCCC1~-119~165	3-ethyl-4-methyl-hex-3-ene~CCC(C)=C(CC)CC~~188	2,4,4-trimethyl-1-hexene~C=C(C)CC(C)(C)CC	1-methyl-1-propyl-cyclopentane~CCCC1(C)CCCC1	1,1-diethylcyclopentane~CCC1(CC)CCCC1	3-methyloct-2-ene~CC=C(C)CCCCC	7-methyloct-2-ene~CC=CCCCC(C)C~~143	7-methyloct-3-ene~CCC=CCCC(C)C	3,5,5-trimethylhex-2-ene~CC=C(C)CC(C)(C)C~~161	1,1,2,2,3,3-hexamethylcyclopropane~CC1(C)C(C)(C)C1(C)C~1~124	3,4,4-trimethylhex-2-ene~CC=C(C)C(C)(C)CC~~137
C9H18O	2,6-dimethyl-4-heptanone~CC(C)CC(=O)CC(C)C~-46~157	nonanal~CCCCCCCCC=O~-19~195	3,3,5-trimethylcyclohexanol~CC1CC(O)CC(C)(C)C1~37~198	4-isopropylcyclohexanol~CC(C)C1CCC(O)CC1	2-nonanone~CCCCCCCC(C)=O~-7~194	hexamethylacetone~CC(C)(C)C(=O)C(C)(C)C~-25~152	3,5,5-trimethylhexanal~CC(CC=O)CC(C)(C)C	1-cyclohexylpropanol~CCC(O)C1CCCCC1~~200	2-methyloctanal~CCCCCCC(C)C=O	1-nonen-3-ol~C=CC(O)CCCCCC~~194	2-propylcyclohexanol~CCCC1CCCCC1O	4-propylcyclohexanol~CCCC1CCC(O)CC1	3-propyl-2-hexanone~CCCC(CCC)C(C)=O~~175	3-nonanone~CCCCCCC(=O)CC~-8~187	2-propan-2-ylcyclohexan-1-ol~CC(C)C1CCCCC1O~38	3-ethyl-2-heptanone~CCCCC(CC)C(C)=O~92~178	4-nonanone~CCCCCC(=O)CCC~~188	2-nonen-1-ol~CCCCCCC=CCO	3-cyclohexyl-1-propanol~OCCCC1CCCCC1~~218	2-heptyloxirane~CCCCCCCC1CO1	3-ethylheptanal~CCCCC(CC)CC=O	2,3,6-trimethylcyclohexanol~CC1CCC(C)C(O)C1C	5-nonanone~CCCCC(=O)CCCC~-4~188	3-methyloctan-2-one~CCCCCC(C)C(C)=O	2,6-dimethyl-5-hepten-1-ol~CC(C)=CCCC(C)CO	7-methyl-4-octanone~CCCC(=O)CCC(C)C~~178	2-methyl-3-octanone~CCCCCC(=O)C(C)C~~171	2-cyclohexyl-1-propanol~CC(CO)C1CCCCC1	1-(4-methylcyclohexyl)ethanol~CC1CCC(C(C)O)CC1	2,6-dimethyl-3-heptanone~CC(C)CCC(=O)C(C)C~~172	4,6-dimethylheptan-2-one~CC(=O)CC(C)CC(C)C~~190	3,5-dimethyl-4-heptanone~CCC(C)C(=O)C(C)CC~345	1-butylcyclopentanol~CCCCC1(O)CCCC1~~192	1-propylcyclohexan-1-ol~CCCC1(O)CCCCC1~~180	1-nonen-4-ol~C=CCC(O)CCCCC	2,4-dimethyl-3-heptanone~CCCC(C)C(=O)C(C)C~~123	3-methyloct-1-en-3-ol~C=CC(C)(O)CCCCC	5-methyl-2-octanone~CCCC(C)CCC(C)=O	cyclooctylmethanol~OCC1CCCCCCC1	2-cyclohexylpropan-2-ol~CC(C)(O)C1CCCCC1	1-methylcyclooctanol~CC1(O)CCCCCCC1~35	(1-methoxyethyl)cyclohexane~COC(C)C1CCCCC1	2,2-dimethyl-3-heptanone~CCCCC(=O)C(C)(C)C~~168	1-ethyl-2-methylcyclohexanol~CCC1(O)CCCCC1C	2,6-dimethyl-cyclohexanemethanol~CC1CCCC(C)C1CO	t-butyl isobutyl ketone~CC(C)CC(=O)C(C)(C)C~~156	2,6-dimethyl-6-hepten-2-ol~C=C(C)CCCC(C)(C)O	1-propan-2-ylcyclohexan-1-ol~CC(C)C1(O)CCCCC1	3-methyl-4-octanone~CCCCC(=O)C(C)CC~~174	2-methyloct-3-en-2-ol~CCCCC=CC(C)(C)O~~177	3-ethyl-4-heptanone~CCCC(=O)C(CC)CC~~175	3,3,4,4-tetramethylpentan-2-one~CC(=O)C(C)(C)C(C)(C)C~60~173	2,3,4-trimethyl-5-hexen-3-ol~C=CC(C)C(C)(O)C(C)C	2-methyl-4-octanone~CCCCC(=O)CC(C)C	4-methyl-1-octen-4-ol~C=CCC(C)(O)CCCC	3,3,5-trimethylhexanal~CC(C)CC(C)(C)CC=O	4-methyloctan-3-one~CCCCC(C)C(=O)CC	7-methyloctan-3-one~CCC(=O)CCCC(C)C~~182	cycloheptaneethanol~OCCC1CCCCCC1	5-ethylheptan-2-one~CCC(CC)CCC(C)=O	8-nonen-1-ol~C=CCCCCCCCO	heptylethenyl ether~C=COCCCCCCC~~166	2,2,5-trimethylcyclohexan-1-ol~CC1CCC(C)(C)C(O)C1	3-methyl-2-(2-methylpropoxy)but-1-ene~C=C(OCC(C)C)C(C)C	2-butyl-2-methyl-oxolane~CCCCC1(C)CCCO1~~168	2,2,6-trimethylcyclohexan-1-ol~CC1CCCC(C)(C)C1O~177
C9H18S	2,2,4,4-tetramethylpentane-3-thione~CC(C)(C)C(=S)C(C)(C)C
C9H18Si	1-trimethylsilyl-3,3-dimethyl-1-butyne~CC(C)(C)C#C[Si](C)(C)C	1-trimethylsilyl-1-hexyne~CCCCC#C[Si](C)(C)C~~155
C9H19N	isometheptene~CNC(C)CCC=C(C)C~~177	cyclopentamine~CNC(C)CC1CCCC1~~171	1-methyl-2-propylpiperidine~CCCC1CCCCN1C~~175	N-isopropylcyclohexylamine~CC(C)NC1CCCCC1~~170	3,3,5-trimethylcyclohexylamine~CC1CC(N)CC(C)(C)C1~~180	1-cyclohexyltrimethylamine~CN(C)CC1CCCCC1~136~173	2,2,6,6-tetramethylpiperidine~CC1(C)CCCC(C)(C)N1~28~153	4-tert-butylpiperidine~CC(C)(C)C1CCNCC1	3,3,5-trimethylazepane~CC1CCNCC(C)(C)C1	1-butylpiperidine~CCCCN1CCCCC1~~174	1,2,2-trimethylcyclohexan-1-amine~CC1(C)CCCCC1(C)N	4-butylpiperidine~CCCCC1CCNCC1	N-tert-butyl-1,1-dimethylallylamine~C=CC(C)(C)NC(C)(C)C	3,5,5-trimethylazepane~CC1CNCCC(C)(C)C1	1-ethylazocane~CCN1CCCCCCC1	cycloheptaneethylamine~NCCC1CCCCCC1	allyldipropylamine~C=CCN(CCC)CCC	2,2,4,6-tetramethylpiperidine~CC1CC(C)NC(C)(C)C1~~156	1-(2-methylpropyl)piperidine~CC(C)CN1CCCCC1
C9H20	nonane~CCCCCCCCC~-53~151	2-methyloctane~CCCCCCC(C)C~-80~143	2,2,4,4-tetramethylpentane~CC(C)(C)CC(C)(C)C~-67~122	2,2-dimethylheptane~CCCCCC(C)(C)C~-113~133	3,4-dimethylheptane~CCCC(C)C(C)CC~~140	2,4-dimethyl-3-ethylpentane~CCC(C(C)C)C(C)C~-122~123	3-methyloctane~CCCCCC(C)CC~-108~144	4-methyloctane~CCCCC(C)CCC~-116~142	2,2,5-trimethylhexane~CC(C)CCC(C)(C)C~-106~124	3-ethylheptane~CCCCC(CC)CC~-115~143	3,5-dimethylheptane~CCC(C)CC(C)CC~~135	2,5-dimethylheptane~CCC(C)CCC(C)C~~135	3-ethyl-4-methylhexane~CCC(C)C(CC)CC~~140	2,2,3-trimethylhexane~CCCC(C)C(C)(C)C~~134	2,3-dimethylheptane~CCCCC(C)C(C)C~-116~141	2,2-dimethyl-3-ethylpentane~CCC(CC)C(C)(C)C~-99~134	2,3,3,4-tetramethylpentane~CC(C)C(C)(C)C(C)C~-102~142	2,2,3,3-tetramethylpentane~CCC(C)(C)C(C)(C)C~-10~140	3-ethyl-3-methylhexane~CCCC(C)(CC)CC~~140	3-ethyl-2,3-dimethylpentane~CCC(C)(CC)C(C)C~~142	tetraethylmethane~CCC(CC)(CC)CC~-33~146	2,4,4-trimethylhexane~CCC(C)(C)CC(C)C~-113~131	2,3,5-trimethylhexane~CC(C)CC(C)C(C)C~-128~131	2,4-dimethylheptane~CCCC(C)CC(C)C~~132	4-ethylheptane~CCCC(CC)CCC~~141	2,3,3-trimethylhexane~CCCC(C)(C)C(C)C~-117~137	4-ethyl-2-methylhexane~CCC(CC)CC(C)C~~134	2,2,4-trimethylhexane~CCC(C)CC(C)(C)C~-122~127	3,3,4-trimethylhexane~CCC(C)C(C)(C)CC~-101~139	3-ethyl-2-methylhexane~CCCC(CC)C(C)C~~138	3,3-dimethylheptane~CCCCC(C)(C)CC~~137	2,6-dimethylheptane~CC(C)CCCC(C)C~-103~135	2,2,3,4-tetramethylpentane~CC(C)C(C)C(C)(C)C~-121~133	2,3,4-trimethylhexane~CCC(C)C(C)C(C)C~~139	4,4-dimethylheptane~CCCC(C)(C)CCC~~134
C9H20O	1-nonanol~CCCCCCCCCO~-5~214	4-nonanol~CCCCCC(O)CCC~~192	diisobutylcarbinol~CC(C)CC(O)CC(C)C~~193	2-nonanol~CCCCCCCC(C)O~-35~194	3,5,5-trimethyl-1-hexanol~CC(CCO)CC(C)(C)C~-70~193	isononanol~CC(C)CCCCCCO~64~206	3-nonanol~CCCCCCC(O)CC~22~195	6-methyloctan-1-ol~CCC(C)CCCCCO~~206	2-methyloctan-1-ol~CCCCCCC(C)CO	4-methyloctan-1-ol~CCCCC(C)CCCO~~180	5-nonanol~CCCCC(O)CCCC~6~195	3-methyl-3-octanol~CCCCCC(C)(O)CC	1-methoxyoctane~CCCCCCCCOC~-52~171	2,6-dimethyl-2-heptanol~CC(C)CCCC(C)(C)O~-10~170	2,2,3-trimethylhexan-3-ol~CCCC(C)(O)C(C)(C)C~~170	3,5-dimethyl-3-heptanol~CCC(C)CC(C)(O)CC	2-methyl-4-octanol~CCCCC(O)CC(C)C	2-methyl-2-octanol~CCCCCCC(C)(C)O~~178	4-methyl-2-propyl-1-pentanol~CCCC(CO)CC(C)C~~192	2,2-dimethyl-3-heptanol~CCCCC(O)C(C)(C)C~62	2,3-dimethyl-3-heptanol~CCCCC(C)(O)C(C)C~~42	4-methyl-4-octanol~CCCCC(C)(O)CCC~~180	2,4,4-trimethyl-3-hexanol~CCC(C)(C)C(O)C(C)C~~172	3,4,4-trimethylhexan-1-ol~CCC(C)(C)C(C)CCO~~191	3-methyloctan-4-ol~CCCCC(O)C(C)CC~~180	2-methoxy-2-methylheptane~CCCCCC(C)(C)OC	2,6-dimethyl-3-heptanol~CC(C)CCC(O)C(C)C~68~175	3-ethyl-3-heptanol~CCCCC(O)(CC)CC	7-methyloctan-4-ol~CCCC(O)CCC(C)C~~185	2,2,4,4-tetramethylpentan-3-ol~CC(C)(C)C(O)C(C)(C)C~49~166	2,4-dimethyl-3-heptanol~CCCC(C)C(O)C(C)C	2-methyl-2-propyl-1-pentanol~CCCC(C)(CO)CCC	5-methyl-4-octanol~CCCC(C)C(O)CCC	3-ethyl-5-methyl-hexan-3-ol~CCC(O)(CC)CC(C)C~~172	2-ethyl-5-methyl-hexan-1-ol~CCC(CO)CCC(C)C	2,2-dimethyl-1-heptanol~CCCCCC(C)(C)CO~~88	3-methyl-2-octanol~CCCCCC(C)C(C)O	trimethylhexanol~CCCCC(C)C(C)(C)O~~184	3-ethylheptan-1-ol~CCCCC(CC)CCO~~206	3,6-dimethyl-3-heptanol~CCC(C)(O)CCC(C)C~~173	2,4-dimethyl-4-heptanol~CCCC(C)(O)CC(C)C~~171	3,5-dimethyl-4-heptanol~CCC(C)C(O)C(C)CC~~179	4-ethyl-4-heptanol~CCCC(O)(CC)CCC~~179	3-ethyl-4-heptanol~CCCC(O)C(CC)CC	2-methyl-3-octanol~CCCCCC(O)C(C)C~~182	2-propylhexan-1-ol~CCCCC(CO)CCC	2-ethylheptan-1-ol~CCCCCC(CC)CO	4-ethyl-3-methyl-hexan-3-ol~CCC(CC)C(C)(O)CC	1-ethoxyheptane~CCCCCCCOCC~-68	3,4,4-trimethyl-3-hexanol~CCC(C)(C)C(C)(O)CC~~166	2-methyl-3-ethyl-2-hexanol~CCCC(CC)C(C)(C)O~~178	3-ethyl-2-heptanol~CCCCC(CC)C(C)O	3-propyl-1-hexanol~CCCC(CCC)CCO	3-ethyl-2,2-dimethyl-3-pentanol~CCC(O)(CC)C(C)(C)C~-19~174	6-methyl-4-octanol~CCCC(O)CC(C)CC	5-methyl-2-octanol~CCCC(C)CCC(C)O	2,2,3,4-tetramethyl-3-pentanol~CC(C)C(C)(O)C(C)(C)C	6-methyloctan-3-ol~CCC(C)CCC(O)CC	7-methyl-3-octanol~CCC(O)CCCC(C)C	2,2,4-trimethyl-3-hexanol~CCC(C)C(O)C(C)(C)C~~169	3,3,4,4-tetramethyl-2-pentanol~CC(O)C(C)(C)C(C)(C)C	2,3,4-trimethyl-3-hexanol~CCC(C)C(C)(O)C(C)C~~179	3-methyl-2-ethyl-1-hexanol~CCCC(C)C(CC)CO	2-methyl-3-ethyl-3-hexanol~CCCC(O)(CC)C(C)C	2,3,5-trimethylhexan-3-ol~CC(C)CC(C)(O)C(C)C	5-methyl-1-octanol~CCCC(C)CCCCO	3-ethyl-4-methyl-hexan-3-ol~CCC(C)C(O)(CC)CC	2,5,5-trimethyl-3-hexanol~CC(C)C(O)CC(C)(C)C	4-ethyl-2-methyl-hexan-3-ol~CCC(CC)C(O)C(C)C	5-ethyl-2-heptanol~CCC(CC)CCC(C)O	amyl-t-butyl ether~CCCCCOC(C)(C)C	3-ethyl-2,4-dimethylpentan-3-ol~CCC(O)(C(C)C)C(C)C~-16~178	4,6-dimethylheptan-2-ol~CC(C)CC(C)CC(C)O~~194	2,4-dimethyl-2-heptanol~CCCC(C)CC(C)(C)O~~135	2,2,5-trimethyl-3-hexanol~CC(C)CC(O)C(C)(C)C	7-methyl-2-octanol~CC(C)CCCCC(C)O	2,5,5-trimethylhexan-2-ol~CC(C)(C)CCC(C)(C)O	4-methyl-3-octanol~CCCCC(C)C(O)CC	3,3,5-trimethylhexan-1-ol~CC(C)CC(C)(C)CCO	4,6-dimethyl-1-heptanol~CC(C)CC(C)CCCO	5-ethyl-1-heptanol~CCC(CC)CCCCO	3,5,5-trimethyl-3-hexanol~CCC(C)(O)CC(C)(C)C	2,3,4-trimethyl-2-hexanol~CCC(C)C(C)C(C)(C)O	4-methyl-2-isopropyl-1-pentanol~CC(C)CC(CO)C(C)C~~187	4-methyl-2-ethyl-1-hexanol~CCC(C)CC(CC)CO~~195	4,5,5-trimethyl-1-hexanol~CC(CCCO)C(C)(C)C~~202	2-methoxyoctane~CCCCCCC(C)OC~~164	3-methyloctan-1-ol~CCCCCC(C)CCO	2,2-dimethyl-4-heptanol~CCCC(O)CC(C)(C)C	6,6-dimethylheptan-1-ol~CC(C)(C)CCCCCO	4,4-dimethyl-3-ethyl-2-pentanol~CCC(C(C)O)C(C)(C)C~~187	2,4-dimethyl-2-ethyl-1-pentanol~CCC(C)(CO)CC(C)C~~188	3,3-diethyl-2-pentanol~CCC(CC)(CC)C(C)O	2,2-dimethyl-3-ethyl-1-pentanol~CCC(CC)C(C)(C)CO	2,3,3,4-tetramethyl-2-pentanol~CC(C)C(C)(C)C(C)(C)O	2,3,4,4-tetramethyl-2-pentanol~CC(C(C)(C)C)C(C)(C)O	2,3-dimethyl-3-ethyl-2-pentanol~CCC(C)(CC)C(C)(C)O	2,4,4-trimethyl-2-hexanol~CCC(C)(C)CC(C)(C)O	2,4,5-trimethyl-2-hexanol~CC(C)C(C)CC(C)(C)O
C9H20S	1-nonanethiol~CCCCCCCCCS~-20~220	tert-nonanethiol~CCCCCCC(C)(C)S	methyl n-octyl sulfide~CCCCCCCCSC	4-thiadecane~CCCCCCSCCC	2,2,4,4-tetramethylpentane-3-thiol~CC(C)(C)C(S)C(C)(C)C	2-nonanethiol~CCCCCCCC(C)S~-69
C9H20Si	3,3-dimethyl-1-trimethylsilyl-1-butene~CC(C)(C)C=C[Si](C)(C)C
C9H21N	tripropylamine~CCCN(CCC)CCC~-100~153	nonylamine~CCCCCCCCCN~-1~198	n-amylbutylamine~CCCCCNCCCC~~181	N-methyldibutylamine~CCCCN(C)CCCC~~159	dimethylheptylamine~CCCCCCCN(C)C~~172	N-methyloctylamine~CCCCCCCCNC~~78	5-aminononane~CCCCC(N)CCCC	N,N-diethylpentan-1-amine~CCCCCN(CC)CC~~156	tert-amyl-tert-butylamine~CCC(C)(C)NC(C)(C)C	N-ethylheptylamine~CCCCCCCNCC	2,6-dimethylheptan-4-amine~CC(C)CC(N)CC(C)C~~165	isononanamine~CC(C)CCCCCCN	N-tert-butyl-2,2-dimethyl-propan-1-amine~CC(C)(C)CNC(C)(C)C	5-methyloctan-2-amine~CCCC(C)CCC(C)N
C9H21P	tripropylphosphine~CCCP(CCC)CCC	triisopropylphosphine~CC(C)P(C(C)C)C(C)C~~81	di-n-butylmethylphosphine~CCCCP(C)CCCC
C9H5N	3-phenylpropiolonitrile~N#CC#CC1=CC=CC=C1~39	4-ethynylbenzonitrile~C#CC1=CC=C(C#N)C=C1
C9H6O	phenylpropargyl aldehyde~O=CC#CC1=CC=CC=C1~140
C9H7N	cinnamonitrile~N#CC=CC1=CC=CC=C1~22~264	quinoline~C1=CC=C2N=CC=CC2=C1~-15~237	isoquinoline~C1=CC=C2C=NC=CC2=C1~26~243	4-cyanostyrene~C=CC1=CC=C(C#N)C=C1~-15	1-benzocyclobutenecarbonitrile~N#CC1CC2=CC=CC=C21
C9H8	3-ethynyltoluene~C#CC1=CC=CC(C)=C1	4-ethynyltoluene~C#CC1=CC=C(C)C=C1~96~169	1-phenyl-1-propyne~CC#CC1=CC=CC=C1~~186	3-phenyl-1-propyne~C#CCC1=CC=CC=C1	indene~C1=CC=C2CC=CC2=C1~-1~182	2-ethynyltoluene~C#CC1=CC=CC=C1C	propa-1,2-dienylbenzene~C=C=CC1=CC=CC=C1
C9H8O	Cinnamaldehyde~O=CC=CC1=CC=CC=C1~-8~246	1-phenyl-2-propyn-1-ol~C#CC(O)C1=CC=CC=C1~22	1-indanone~O=C1CCC2=CC=CC=C12~40~243	indene oxide~C1=CC=C2C(=C1)CC1OC21~24	acrylophenone~C=CC(=O)C1=CC=CC=C1	4-ethynylanisole~C#CC1=CC=C(OC)C=C1~26	2-indanone~O=C1CC2=CC=CC=C2C1~58	2H-chromene~C1=CC=C2OCC=CC2=C1~~132	3-phenyl-2-propyn-1-ol~OCC#CC1=CC=CC=C1~120~138	2-methylbenzofuran~CC1=CC2=CC=CC=C2O1~154~194	5-methylbenzofuran~CC1=CC=C2OC=CC2=C1~~198	3-methylbenzofuran~CC1=COC2=CC=CC=C12~~197	7-methylbenzofuran~CC1=C2OC=CC2=CC=C1~109~190	4H-1-benzopyran~C1=CC=C2OC=CCC2=C1
C9H8O4	Aspirin~CC(=O)OC1=CC=CC=C1C(=O)O~136
C9H8S	3-methyl-1-benzothiophene~CC1=CSC2=CC=CC=C12~-40	6-methyl-1-benzothiophene~CC1=CC=C2C=CSC2=C1	5-methyl-1-benzothiophene~CC1=CC=C2SC=CC2=C1~20	2-methyl-1-benzothiophene~CC1=CC2=CC=CC=C2S1~262	4-methyl-1-benzothiophene~CC1=C2C=CSC2=CC=C1	phenyl propargyl sulfide~C#CCSC1=CC=CC=C1
C9H9N	3-phenylpropionitrile~N#CCCC1=CC=CC=C1~-1~261	2-phenylpropionitrile~CC(C#N)C1=CC=CC=C1~210~231	2-methylbenzyl cyanide~CC1=CC=CC=C1CC#N~142~244	3-methylindole~CC1=CNC2=CC=CC=C12~95~266	4-methylbenzyl cyanide~CC1=CC=C(CC#N)C=C1~18~242	3-methylbenzyl cyanide~CC1=CC(CC#N)=CC=C1~~248	7-methylindole~CC1=C2NC=CC2=CC=C1~83~266	1-methylindole~CN1C=CC2=CC=CC=C21~186~241	5-methylindole~CC1=CC=C2NC=CC2=C1~61~267	tripropargylamine~C#CCN(CC#C)CC#C~~82	2-methylindole~CC1=CC2=CC=CC=C2N1~59~273	2,3-dimethylbenzonitrile~CC1=C(C)C(C#N)=CC=C1~16	3,4-dimethylbenzonitrile~CC1=C(C)C=C(C#N)C=C1~69	2,6-dimethylbenzonitrile~CC1=CC=CC(C)=C1C#N~90	2,4-dimethylbenzonitrile~CC1=CC(C)=C(C#N)C=C1~24	6-methylindole~CC1=CC=C2C=CNC2=C1~31	4-methylindole~CC1=C2C=CNC2=CC=C1~5~267	4-ethylbenzonitrile~CCC1=CC=C(C#N)C=C1~-24	2,5-dimethylbenzonitrile~CC1=CC(C#N)=C(C)C=C1~2	3,5-dimethylbenzonitrile~CC1=CC(C)=CC(C#N)=C1~42	2-ethylbenzonitrile~CCC1=CC=CC=C1C#N	2-methylisoindole~CN1C=C2C=CC=CC2=C1
C9HN	2,4,6,8-nonatetraynenitrile~C#CC#CC#CC#CC#N
CCl2F2	Freon-12~FC(F)(Cl)Cl~-157~-30
CCl2F3P	(trifluoromethyl)dichlorophosphine~FC(F)(F)P(Cl)Cl
CCl2FH	dichlorofluoromethane~FC(Cl)Cl~-130~9
CCl2FNO	dichloro-fluoro-nitrosomethane~O=NC(F)(Cl)Cl
CCl2H2	Dichloromethane~ClCCl~-95~40
CCl2H2O	dichloromethanol~OC(Cl)Cl
CCl2H3N	methyldichloramine~CN(Cl)Cl
CCl2H3O2P	methyl dichlorophosphate~COP(=O)(Cl)Cl~-59
CCl2H3OP	methyl dichlorophosphite~COP(Cl)Cl~-91~93
CCl2H3P	methyldichlorophosphine~CP(Cl)Cl~82
CCl2H4Si	methyldichlorosilane~C[SiH](Cl)Cl~-93~41
CCl2HN5	1-dichloroaminotetrazole~ClN(Cl)N1C=NN=N1
CCl2OS	chlorocarbonylsulfenyl chloride~O=C(Cl)SCl~~98
CCl2S	thiophosgene~S=C(Cl)Cl~~73
CCl2S2	chlorothioformylsulfenylchloride~S=C(Cl)SCl
CCl3F	trichlorofluoromethane~FC(Cl)(Cl)Cl~-110~24
CCl3F2P	difluoro(trichloromethyl)phosphane~FP(F)C(Cl)(Cl)Cl
CCl3H	chloroform~ClC(Cl)Cl~-63~61
CCl3H2P	dichloro(chloromethyl)phosphane~ClCP(Cl)Cl	trichloromethylphosphane~PC(Cl)(Cl)Cl
CCl3H3Si	methyltrichlorosilane~C[Si](Cl)(Cl)Cl~-76~66
CCl3NO	trichloro(nitroso)methane~O=NC(Cl)(Cl)Cl
CCl4	Carbon tetrachloride~ClC(Cl)(Cl)Cl~-23~77
CCl4H2Si	(chloromethyl)trichlorosilane~ClC[Si](Cl)(Cl)Cl~~118
CCl4H3NP2	bis(dichlorophosphino)methylamine~CN(P(Cl)Cl)P(Cl)Cl
CCl5HSi	trichloro(dichloromethyl)silane~ClC(Cl)[Si](Cl)(Cl)Cl~~145
CCl5P	trichloromethylphosphorous dichloride~ClP(Cl)C(Cl)(Cl)Cl
CCl6H2Si2	bis(trichlorosilyl)methane~Cl[Si](Cl)(Cl)C[Si](Cl)(Cl)Cl
CCl6Si	trichloro(trichloromethyl)silane~ClC(Cl)(Cl)[Si](Cl)(Cl)Cl~115~156
CClF2H	difluorochloromethane~FC(F)Cl~-157~-41
CClF2NO	chloro-difluoro-nitrosomethane~O=NC(F)(F)Cl
CClF3	trifluoromethyl chloride~FC(F)(F)Cl~-181~-81
CClF3S	trifluoromethyl thiohypochlorite~FC(F)(F)SCl~~-1
CClFH2	chlorofluoromethane~FCCl~-135~-9
CClFO	carbonyl chloride fluoride~O=C(F)Cl~-148~-47
CClFS	carbonothioic chloride fluoride~FC(=S)Cl
CClH2NO	carbamic chloride~N=C(O)Cl
CClH3	Chloromethane~CCl~-98~-24
CClH3O	methyl hypochlorite~COCl
CClH3S	methanesulfenylchloride~CSCl
CClH4N	N-chloromethanamine~CNCl
CClH5Si	(chlorosilyl)methane~C[SiH2]Cl~-135~7
CClHO	formyl chloride~O=CCl
CClNO	chlorine isocyanate~O=C=NCl
CClNS	chlorine thiocyanate~N#CSCl
CF2H2	difluoromethane~FCF~-137~-52
CF2H3O2P	difluorophosphoryloxymethane~COP(=O)(F)F
CF2N2	difluoro-3H-diazirine~FC1(F)N=N1	difluorocyanamide~N#CN(F)F
CF2NOP	phosphorisocyanatidous difluoride~O=C=NP(F)F
CF2NP	difluorocyanophosphine~N#CP(F)F
CF2NPS	phosphor(isothiocyanatidous) difluoride~FP(F)N=C=S
CF2O	carbonyl fluoride~O=C(F)F~-111~-84
CF2S	carbonothioic difluoride~FC(F)=S
CF3H	fluoroform~FC(F)F~-155~-82
CF3H2P	trifluoromethylphosphine~FC(F)(F)P
CF3H3Si	methyltrifluorosilane~C[Si](F)(F)F~-73~-30
CF3HS	trifluoromethanethiol~FC(F)(F)S~~-37
CF3N	difluoro-N-fluoromethanimine~FN=C(F)F
CF3NO	trifluoronitrosomethane~O=NC(F)(F)F~-197~-94
CF4	carbon tetrafluoride~FC(F)(F)F~-184~-128
CF4H3NP2	bis(difluorophosphino)methylamine~CN(P(F)F)P(F)F
CF4HN	N,N,1,1-tetrafluoromethylamine~FC(F)N(F)F
CF4N2	tetrafluorodiaziridine~FN1N(F)C1(F)F
CF4O	trifluoromethylhypofluorite~FOC(F)(F)F~~-94
CF4O2	bis(fluoroxy)perfluoromethane~FOC(F)(F)OF
CF5N	pentafluoromethylamine~FN(F)C(F)(F)F
CF5N3	pentafluoroguanidine~FN=C(N(F)F)N(F)F
CF6N2	hexafluoromethanediamine~FN(F)C(F)(F)N(F)F
CFH3	fluoromethane~CF~-143~-78
CFH3O	methyl hypofluorite~COF
CFHO	formyl fluoride~O=CF~-142~-26
CFHO2	carbonofluoridic acid~O=C(O)F
CFNS	fluoro thiocyanate~N#CSF
CH2N2	cyanamide~N#CN~46	methanediimine~N=C=N	3H-diazirine~C1N=N1~~-14
CH2N4	1H-tetrazole~C1=NNN=N1~157
CH2N4O	5-hydroxtetrazole~O=C1N=NNN1
CH2N4S	1,2,3,4-thiatriazol-5-amine~NC1=NN=NS1
CH2O	formaldehyde~C=O~-92~-19
CH2O2	Formic acid~O=CO~8~101	dioxirane~C1OO1
CH2O3	Carbonic acid~O=C(O)O~212	performic acid~O=COO
CH2OS	methanethioic s-acid~O=CS
CH2S	methanethial~C=S~~141
CH2S3	carbonotrithioic acid~S=C(S)S
CH3N	methanimine~C=N~112
CH3N3O2	nitrosourea~NC(=O)NN=O~111
CH3N5	5-aminotetrazole~NC1=NNN=N1~199
CH3NO	formamide~NC=O~3~217	formaldoxime~C=NO~1~109	nitrosomethane~CN=O
CH3NO2	methyl nitrite~CON=O~-16~-12	nitrosomethanol~O=NCO
CH3NOSi	isocyanatosilane~O=C=N[SiH3]
CH3NS	thioformamide~NC=S~26
CH3NS2	dithiocarbamic acid~N=C(S)S~137
CH3NSi	silicon monocyanide~N#C[SiH3]
CH4N2	methyl diazene~CN=N
CH4N2O	urea~NC(N)=O~132~353	formylhydrazine~NNC=O~54	N'-hydroxymethanimidamide~NC=NO~114
CH4N2O2	hydroxyurea~NC(=O)NO~141
CH4N2S	thiourea~NC(N)=S~176
CH4N4O	nitrosoguanidine~NC(N)=NN=O
CH4NO5P	carbamoyl phosphate~N=C(O)OP(=O)(O)O
CH4O	methanol~CO~-97~64
CH4O2	methanediol~OCO	methyl hydroperoxide~COO~-72~86
CH4O3	hydroperoxymethanol~OCOO
CH4O4S	methyl hydrogen sulfate~COS(=O)(=O)O~-30
CH4OS	methanesulfenic acid~CSO
CH4S	Methanethiol~CS~-123~6
CH4S2	dithiomethane~SCS	methyl hydrodisulfide~CSS
CH5N	Methylamine~CN~-93~-6
CH5N3	guanidine~N=C(N)N~50
CH5N3O	semicarbazide~NNC(N)=O~96
CH5N3S	thiosemicarbazide~NNC(N)=S~183
CH5NO	methoxyamine~CON~~49	N-methylhydroxylamine~CNO~88
CH5O4P	methyl dihydrogen phosphate~COP(=O)(O)O
CH5P	methylphosphine~CP~~-16
CH6N2	methylhydrazine~CNN~-52~83
CH6N4	aminoguanidine~NN=C(N)N~133
CH6N4O	carbohydrazide~NNC(=O)NN~154
CH6N4S	thiocarbohydrazide~NNC(=S)NN~170
CH6O7P2	methyl phosphono hydrogen phosphate~COP(=O)(O)OP(=O)(O)O
CH6OSi	methoxysilane~CO[SiH3]~-98~-21
CH6Si	methylsilane~C[SiH3]~-156~-57
CH8N6	1,2,3-triaminoguanidine~NN=C(NN)NN
CH9NSi2	N,N-bis(silanyl)methanamine~CN([SiH3])[SiH3]
CHN	hydrogen cyanide~C#N~-13~26
CHNO	cyanic acid~N#CO~-86~23	isocyanic acid~N=C=O~-86
CHNS	thiocyanic acid~N#CS~0	isothiocyanic acid~N=C=S
CN2O	nitrosyl cyanide~N#CN=O
CO2	carbon dioxide~O=C=O~-57
COS	carbonyl sulfide~O=C=S~-139~-50
CS2	carbon disulfide~S=C=S~-112~46
Cl2	chlorine~ClCl~-101~-34
Cl2F2Si	difluorodichlorosilane~F[Si](F)(Cl)Cl~-44~-32
Cl2FOP	phosphoric dichloride fluoride~O=P(F)(Cl)Cl~-80~53
Cl2FP	phosphorus dichloromonofluoride~FP(Cl)Cl~-144~14
Cl2H2Si	dichlorosilane~Cl[SiH2]Cl~-122~8
Cl2HN	dichloroamine~ClNCl
Cl2O	chlorine monoxide~ClOCl~-121~2
Cl2S	sulfur chloride (scl2)~ClSCl~-122~60
Cl2S2	sulfur monochloride~ClSSCl~-77~137
Cl3FSi	trichlorofluorosilane~F[Si](Cl)(Cl)Cl~~12
Cl3HSi	trichlorosilane~Cl[SiH](Cl)Cl~-128~33
Cl3N	trichloramine~ClN(Cl)Cl~-40~71
Cl3OP	phosphoryl chloride~O=P(Cl)(Cl)Cl~1~106
Cl3P	phosphorus trichloride~ClP(Cl)Cl~-93~76
Cl4FP	(tb-5-12)-tetrachlorofluorophosphorane~FP(Cl)(Cl)(Cl)Cl~-132~-43
Cl4P2	tetrachlorodiphosphane~ClP(Cl)P(Cl)Cl~-28~180
Cl4Si	tetrachlorosilane~Cl[Si](Cl)(Cl)Cl~-69~58
Cl5P	phosphorus pentachloride~ClP(Cl)(Cl)(Cl)Cl~160
Cl6OSi2	hexachlorodisiloxane~Cl[Si](Cl)(Cl)O[Si](Cl)(Cl)Cl~-28~137
Cl6Si2	1,1,1,2,2,2-hexachlorodisilane~Cl[Si](Cl)(Cl)[Si](Cl)(Cl)Cl~2~146
ClF	chlorine monofluoride~FCl~-156~-101
ClF2N	chlorodifluoroamine~FN(F)Cl~-195~-67
ClF2OP	chlorodifluorophosphorus oxide~O=P(F)(F)Cl~-96~3
ClF2P	phosphorous chloride difluoride~FP(F)Cl~-165~-47
ClF3Si	chlorotrifluorosilane~F[Si](F)(F)Cl~-138~-70
ClH2N	monochloramine~NCl~-66
ClH2P	phosphonium chloride~PCl
ClH3Si	chlorosilane~[SiH3]Cl~-118~-30
ClHO	hypochlorous acid~OCl
ClNO	nitrosyl chloride~O=NCl~-60~-6
ClO2P	phosphenic chloride~O=P(=O)Cl
ClOP	phosphorus chloride oxide~O=PCl
F2	fluorine~FF~-220~-188
F2H2NP	phosphoramidous difluoride~NP(F)F
F2H2Si	silicon difluoride~F[SiH2]F~-122~-78
F2H6NPSi2	(difluorophosphino)disilylamine~FP(F)N([SiH3])[SiH3]
F2HN	difluoroamine~FNF~-116~-23
F2HO2P	phosphorodifluoridic acid~O=P(O)(F)F
F2HP	difluorophosphine~FPF
F2N2	difluorodiazene~FN=NF~-172~-111
F2N2O	nitrosodifluoroamine~O=NN(F)F
F2O	oxygen difluoride~FOF~-224~-144
F2O2	fluorine dioxide~FOOF~-163~57
F2S	sulfur difluoride~FSF
F2S2	difluorodisulfane~FSSF~-133~15
F3H2PSi	trifluorosilylphosphane~F[Si](F)(F)P
F3HOSi	trifluoro(hydroxy)silane~O[Si](F)(F)F
F3N	nitrogen trifluoride~FN(F)F~-207~-129
F3OP	phosphoryl fluoride~O=P(F)(F)F~-68~-40
F3P	phosphorus trifluoride~FP(F)F~-151~-102
F4H3NP2Si	bis(difluorophosphino)silylamine~FP(F)N([SiH3])P(F)F
F4HNP2	imidodiphosphorous tetrafluoride~FP(F)NP(F)F
F4N2	tetrafluorohydrazine~FN(F)N(F)F~-164~-74
F4OP2	diphosphorous tetrafluoride~FP(F)OP(F)F
F4P2	diphosphorus tetrafluoride~FP(F)P(F)F~-86~-6
F4S	sulfur tetrafluoride~FS(F)(F)F~-125~-40
F4Si	silicon tetrafluoride~F[Si](F)(F)F~-90~-86
F5HSi2	difluorosilyl(trifluoro)silane~F[SiH](F)[Si](F)(F)F
F5P	pentafluorophosphorane~FP(F)(F)(F)F~-94~-85
F6NP3	nitridotriphosphorous hexafluoride~FP(F)N(P(F)F)P(F)F
F6OSi2	hexafluorodisiloxane~F[Si](F)(F)O[Si](F)(F)F
F6S	sulfur hexafluoride~FS(F)(F)(F)(F)F~-51
F6Si2	hexafluorodisilane~F[Si](F)(F)[Si](F)(F)F
FH2N	monofluoroamine~NF
FHO	hypofluorous acid~OF~-117
FHS	thiohypofluorous acid~FS
FNO	nitrosyl fluoride~O=NF~-132~-60
FNO2	fluoro nitrite~O=NOF
H10Si4	tetrasilane~[SiH3][SiH2][SiH2][SiH3]~-90~108
H12Si5	bis(disilanyl)silane~[SiH3][SiH2][SiH2][SiH2][SiH3]~-73~153
H2N2	diazene~N=N~162
H2N2O	nitrosamide~NN=O~62~193
H2N2O2	hyponitrous acid~O=NNO~137
H2O2	hydrogen peroxide~OO~0~150
H2O3	trioxidane~OOO~148
H2O3S	sulfurous acid~O=S(O)O
H2O4S	sulfuric acid~O=S(=O)(O)O~10~337
H2O7S2	disulfuric acid~O=S(=O)(O)OS(=O)(=O)O
H2O8S2	peroxydisulfuric acid~O=S(=O)(O)OOS(=O)(=O)O
H2S2	disulfides~SS~~71
H2S3	trisulfane~SSS
H2S4	dihydrogen tetrasulfide~SSSS
H2S5	dihydrogen pentasulfide~SSSSS
H3N3	triazene~N=NN
H3NO	hydroxylamine~NO~33~58
H3NO4S	hydroxylamine-o-sulfonic acid~NOS(=O)(=O)O~210
H3O3P	phosphonic acid~O=[PH](O)O~74~200	phosphorous acid~OP(O)O
H3O4P	phosphoric acid~O=P(O)(O)O~42~407
H3OP	phosphinous acid~OP
H3PS	phosphinothious acid~PS
H4N2	hydrazine~NN~2~114
H4N4	tetrazone~NN=NN
H4O4Si	monosilicic acid~O[Si](O)(O)O
H4O7P2	pyrophosphoric acid~O=P(O)(O)OP(=O)(O)O~72
H4P2	diphosphine~PP~-99
H5NOSi2	disilicon mononitride monoxide~N1[SiH2]O[SiH2]1
H5P3	triphosphine~PPP
H6OSi2	disiloxane~[SiH3]O[SiH3]~-144~-15	disilanol~O[SiH2][SiH3]~126
H6Si2	disilane~[SiH3][SiH3]~-129~-15
H8Si3	trisilane~[SiH3][SiH2][SiH3]~-117~53
HNO	oxoazane~N=O
HNO2	nitrous acid~O=NO~42~158
HNO3	peroxynitrous acid~O=NOO
HNO5S	nitrosylsulfuric acid~O=NOS(=O)(=O)O~74
HO2P	phosphinic acid~O=PO~26~130
HO3P	metaphosphoric acid~O=P(=O)O
HOP	phosphine oxide~O=P
N2	nitrogen~N#N~-210~-196
N4Si3	silicon nitride~N12[Si]34N5[Si]16N3[Si]25N46~1900
O2	oxygen~O=O~-219~-183
O2S	sulfur dioxide~O=S=O~-75~-10
O3P2	phosphorus trioxide~O=POP=O~24~173
O3S	sulfur trioxide~O=S(=O)=O~17~44
O4P2	diphosphorus tetraoxide~O=POP(=O)=O
O5P2	diphosphonate~O=P(=O)OP(=O)=O~562~605
O6P4	phosphorus(iii) oxide~O1P2OP3OP1OP(O2)O3
OS	sulfur oxide~O=S~180
P4	phosphorus tetramer~P12P3P1P23
P4S2	tetraphosphorus disulfide~S1P2SP3P1P23
P4S3	tetraphosphorus trisulfide~S1P2SP3P1P3S2~173~407
P4S5	tetraphosphorus pentasulfide~S1P2SP3SP1SP3S2
P4S6	tetraphosphorus hexasulfide~S1P2SP3SP1SP(S2)S3
S4	tetrathietane~S1SSS1
S5	pentathiolane~S1SSSS1
S6	hexasulfur~S1SSSSS1
S7	heptathiepane~S1SSSSSS1
S8	cyclooctasulfur~S1SSSSSSS1`;
  root.CATFACTS = `1-Butene|A gas used to make plastic bags and stretch wrap softer and tougher.
2-Butene|The same atoms as 1-butene, with the double bond in the middle of the chain instead of the end.
Isobutene|The main ingredient of butyl rubber, which keeps air inside tires.
Propene|Join thousands of these in a chain and you get polypropylene, the plastic in food tubs and bottle caps.
Butane|The fuel in pocket lighters. A little pressure is enough to keep it liquid.
Isobutane|Used as a coolant in many home refrigerators.
Pentane|It boils just below body temperature, so it is used to puff up foam plastics.
Isooctane|Gasoline ratings are based on this. Pure isooctane scores exactly 100.
Octane|One of the many molecules in gasoline.
Cyclopropane|Three carbons bent into a tight triangle. The bonds are strained, so it reacts more easily than propane.
Cyclohexane|A ring of six carbons. In 3D it is not flat: it folds into a shape chemists call a chair. Used to make nylon.
Benzene|Its ring of six carbons shares some of its electrons all the way around, which makes it very stable. It can cause cancer, so it is handled with care.
Toluene|A benzene ring with one extra carbon. It is a strong-smelling solvent used in paint thinner.
Styrene|Long chains of this make polystyrene, the plastic in foam cups.
Naphthalene|Two rings side by side. It is the smell of old-fashioned mothballs.
Isoprene|The building block of natural rubber. Trees give off huge amounts of it on hot days.
Limonene|The smell of orange peel.
Isopropyl alcohol|Rubbing alcohol.
Ethylene glycol|Antifreeze for car engines. It tastes sweet but is poisonous.
Propylene glycol|A safer relative of antifreeze, used in some foods and stage fog.
Glycerol|Thick and sweet. It is the backbone of every fat and oil, and it keeps soap from drying your skin.
Menthol|The cool feeling in mint. It switches on the same nerves that sense cold.
Cholesterol|Every cell in your body has it. It helps keep the cell’s outer skin firm but flexible.
Dimethyl ether|It has the same atoms as drinking alcohol, joined in a different order. It is a gas used in spray cans.
Diethyl ether|One of the first medicines used to put patients to sleep for surgery, in the 1840s.
Acetone|The sharp smell of nail polish remover.
Acetaldehyde|Your body turns alcohol into this, and it is part of why people feel sick after drinking.
Benzaldehyde|The smell of almonds and cherry flavoring.
Cinnamaldehyde|The taste and smell of cinnamon.
Vanillin|The main flavor of vanilla.
Formic acid|The sting in many ant bites. Its name comes from the Latin word for ant.
Lactic acid|The sour taste in yogurt. Your muscles make it during hard exercise.
Citric acid|The sour taste in lemons.
Oxalic acid|Found in rhubarb leaves, and one reason not to eat them.
Butyric acid|The smell of rancid butter.
Ascorbic acid (vitamin C)|Your body can’t make it, so you have to eat it. Without it, people get scurvy.
Aspirin|A pain reliever based on a chemical found in willow bark.
Ibuprofen|A common pain and fever medicine.
Acetaminophen|The pain and fever medicine in Tylenol.
Ethyl acetate|A fruity-smelling solvent in glue and nail polish remover.
Isoamyl acetate|The smell of banana candy.
Ethyl butyrate|A pineapple and orange juice smell.
Methyl salicylate|Wintergreen flavor.
Glycine|The smallest amino acid, one of the pieces proteins are built from. It has been found in a comet.
Alanine|One of the 20 or so amino acids your proteins are built from.
Trimethylamine|The smell of fish that is no longer fresh.
Putrescine|One of the smells of rotting meat, and it’s named for it.
Cadaverine|Part of the smell of decay, and it’s named for it.
Caffeine|It blocks the signal that tells your brain it is tired.
Theobromine|A gentle relative of caffeine in chocolate. It is why chocolate is dangerous for dogs.
Nicotine|The addictive part of tobacco. The plant makes it to poison insects.
Dopamine|A messenger between brain cells, tied to movement, motivation and reward.
Serotonin|A messenger tied to mood and sleep. Most of it is made in your gut.
Adrenaline|Your body releases it when you are scared or excited, and your heart speeds up.
Capsaicin|What makes chili peppers feel hot. It switches on the nerves that sense heat.
Glucose|The sugar your cells burn for energy.
Sucrose (table sugar)|Two smaller sugars, glucose and fructose, joined together.
Adenine|One of the four letters of DNA.
Guanine|One of the four letters of DNA.
Cytosine|One of the four letters of DNA.
Thymine|One of the four letters of DNA.
Uracil|RNA uses this letter where DNA uses thymine.
Methanethiol|A smell of rotten cabbage. It is part of bad breath.
Ethanethiol|Added to propane so you can smell a leak. People can smell a few parts in a billion.
Dimethyl sulfide|Part of the smell of the sea.
Vinyl chloride|Long chains of this make PVC, the plastic in white water pipes. The gas itself can cause cancer.
Tetrafluoroethylene|Long chains of this make the nonstick coating on pans.
Freon-12|An old refrigerator coolant. It is banned in most uses because it damages the ozone layer.
Carbonic acid|What carbon dioxide makes when it dissolves in water. It gives soda some of its bite.
Oleic acid|The main fat in olive oil.
Palmitic acid|A common fat in palm oil, butter and meat.
Geraniol|A rose smell.
Linalool|A lavender smell.
Eugenol|The smell of cloves.
Melatonin|Your brain makes it at night, and it helps set your sleep clock.
Penicillin G|The first antibiotic to save lives on a large scale. A mold makes it.
Camphor|A strong-smelling solid used in some chest rubs.
Thymol|The smell of thyme.`;
  // structure, heat of formation as a gas (kJ per mole), and the temperature where it starts to burn in air by itself (C). Measured values from ATcT, the CRC Handbook, NIST and fire-safety tables, by way of the same library.
  root.CATHEAT = `C#C 228.3 305
C#CC 185.8 340
C#CC(=C)C 259.0 272
C#CC(C)(C)C 106.6
C#CC(C)C 136.4
C#CC1=CC=CC=C1 306.6 420
C#CC=C 295
C#CCC 165.4
C#CCCC 144.3
C#CCCCC 122.3
C#CCCCCC 103.8
C#CCCCCCC 80.7
C#CCCCCCCC 62.3
C#CCCCCCCCC 41.9
C#CCO  346
C#N 129.3 538
C1=CC2C3C=CC(C3)C2C1  455
C1=CC2CCC1C2 90
C1=CC=C2C=CC=CC2=C1 150.6 540
C1=CC=C2C=NC=CC2=C1 204.6
C1=CC=C2CC=CC2=C1 163.4
C1=CC=C2CCCC2=C1 60.3
C1=CC=C2CCCCC2=C1 26.0 385
C1=CC=C2COCC2=C1 -30.1
C1=CC=C2N=CC=CC2=C1 200.5
C1=CC=C2NC=CC2=C1 156.5
C1=CC=C2SC=CC2=C1 166.3
C1=CC=CC=C1 83.2 498
C1=CC=CC=CC=C1 297.6
C1=CC=NC=C1 140.4 482
C1=CC=NN=C1 278.3
C1=CCC=C1 101.3 465
C1=CCC=CC1 104.7
C1=CCCC1 34.0 309
C1=CCCC=C1 104.6
C1=CCCC=CCC1 57
C1=CCCCC1 -5.0 244
C1=CCCCCC1 28.8
C1=CCOC1 -89.3
C1=CN=CC=N1 196.1
C1=CN=CN=C1 195.7
C1=CNC=C1 108.2
C1=CNC=N1 132.9
C1=CNN=C1 179.4
C1=COC=C1 -34.8 390
C1=COC=N1 -15.5
C1=COCC1 -72.2
C1=CON=C1 78.6
C1=CSC=C1 114.9 395
C1=NCCC1 63
C1C2CC3CC1CC(C2)C3 -134.7
C1CC1 53.6 500
C1CC2CCC1C2 -54.8
C1CC2CCC1CC2 -99
C1CCC1 27.7
C1CCC2CCCCC2C1 -169.2 288
C1CCCC1 -76.4 320
C1CCCCC1 -122.1 244
C1CCCCCC1 -118.1
C1CCCCCCC1 -124.4
C1CCCNCC1 -45.0 279
C1CCNC1 -3.6
C1CCNCC1 -47.1
C1CCOC1 -184.1 230
C1CCOCC1 -223.4
C1CCSC1 -34.1 200
C1CN1 126.5 320
C1CN2CCN1CC2 76.1
C1CNCCN1 24.3 320
C1CO1 -52.7 429
C1COC1 -80.5
C1COCCN1  275
C1COCCO1 -315.3 375
C1COCOC1 -340.6
C1CS1 82
C1CSC1 60.6
C1N2CN3CN1CN(C2)C3 199
C1OCOCO1 -465.9 410
C=C 52.6 440
C=C(C)C -17.6 483
C=C(C)C(=C)C 71.3
C=C(C)C(=O)O -368.4
C=C(C)C(=O)OC -341.7 430
C=C(C)C(=O)OCCCC  289
C=C(C)C(C)(C)C -85.5
C=C(C)C(C)C -62.4
C=C(C)C(N)=O -157.7
C=C(C)C1=CC=CC=C1 118.3 445
C=C(C)C=O -106.4
C=C(C)CC -35.2
C=C(C)CC(C)(C)C -110.5
C=C(C)CCC -59.4
C=C(C)Cl -21
C=C(CC)CC -56
C=C(Cl)Cl 2.8 530
C=C(F)F -332.9 380
C=C1C2CCC(C2)C1(C)C -28
C=C1CC(=O)O1 -190.3 262
C=C=C 190.2
C=C=C(C)C 129.1
C=C=CC 162.3
C=C=CCC 140.7
C=C=O -48.6
C=CC 20.4 455
C=CC#N 180.6 480
C=CC(=C)C 75.5 220
C=CC(=C)Cl -18.9 320
C=CC(=O)O -330.6 406
C=CC(=O)OC -333.0 455
C=CC(=O)OCC -354.2 350
C=CC(=O)OCC(C)C  427
C=CC(=O)OCCCC -375.3 268
C=CC(C)(C)C -60.3
C=CC(C)C -27.5
C=CC(C)CC -49.5
C=CC(Cl)CCl  469
C=CC(F)(F)F -614.2 490
C=CC(N)=O -130.2 424
C=CC1=CC=C(C)C=C1 142.9
C=CC1=CC=CC(C)=C1 143.7
C=CC1=CC=CC=C1 147.9 490
C=CC1=CC=CC=C1C 146.8
C=CC1CC2C=CC1C2 158.8
C=CC1CC=CCC1 69.5 257
C=CC=C 110.0 420
C=CC=CC 76.1
C=CC=CCC 54
C=CC=O -74.0 217
C=CCC -0.0 345
C=CCC#N 159.7
C=CCC(C)C -51.3
C=CCC=C 105.7
C=CCCC -21.1 275
C=CCCC(C)C -65.7
C=CCCC=C 84.2
C=CCCCC -43.5 245
C=CCCCCC -62.3
C=CCCCCCC -81.3
C=CCCCCCCC -58.2
C=CCCCCCCCC -123.3 235
C=CCCl -5.6 390
C=CCN  374
C=CCO -124.5 378
C=CCOC(C)=O  348
C=CCOCC1CO1  249
C=CCl 22.1 415
C=CF -142.5
C=COC(C)=O -314.4 385
C=COC=C -13.6
C=COCC -140.8
C=COCCCC -182.6
C=O -109.2 424
C=S 108.5
CC -83.8 515
CC#CC 145.8
CC#CCC 128.9
CC#CCCC 107.7
CC#N 74.0 523
CC(=O)C(C)(C)C -290.6
CC(=O)C(C)=O -326.5
CC(=O)C(C)C -262.6
CC(=O)C1=CC=CC=C1 -86.7 570
CC(=O)C=C(C)C -179.8 306
CC(=O)CC(C)(C)O -494.8 680
CC(=O)CC(C)=O -382.0 340
CC(=O)CC(C)C -291.2 475
CC(=O)CC=O -326.8
CC(=O)Cl -241.5 390
CC(=O)N(C)C -228
CC(=O)NC1=CC=C(O)C=C1  540
CC(=O)NC1=CC=CC=C1  540
CC(=O)O -432.2 510
CC(=O)OC(C)(C)C -516.5 435
CC(=O)OC(C)=O -572.5 316
CC(=O)OC(C)C -481.6 425
CC(=O)OC(C)OC(C)=O -812.6
CC(=O)OC1=CC=CC=C1 -279.8
CC(=O)OC1CCCCC1 -507.2
CC(=O)OCC(C)C  421
CC(=O)OCCC(C)C  360
CC(C)(C)C -168.0 450
CC(C)(C)C(=O)O -491.3
CC(C)(C)C(C)(C)C -226
CC(C)(C)C1=CC=CC=C1 -23
CC(C)(C)CC(C)(C)C -241.6
CC(C)(C)CCC(C)(C)C -285
CC(C)(C)Cl -182.2 541
CC(C)(C)N -121
CC(C)(C)O -312.5 360
CC(C)(C)OC(C)(C)C -362
CC(C)(C)OC=O -456.8
CC(C)(C)OO -245.9
CC(C)(C)OOC(C)(C)C -341.4 170
CC(C)(C)S -109.6
CC(C)(C)SC(C)(C)C -188.8
CC(C)(C)SSC(C)(C)C -201
CC(C)(O)C#N  543
CC(C)(O)C(C)(C)OC=O -676.3
CC(C)=C(C)C -68.1
CC(C)=C=O -109
CC(C)=CC(C)(C)C -104.9
CC(C)=CC=C(C)C -19.2
CC(C)=O -216.1 539
CC(C)C -135.4 460
CC(C)C#N 23.4
CC(C)C(=O)C(C)C -311.3
CC(C)C(=O)O  443
CC(C)C(C)(C)C -204.4
CC(C)C(C)(C)C(C)C -236.1
CC(C)C(C)C -178.1 396
CC(C)C(C)C(C)(C)C -236.9
CC(C)C(C)C(C)C -217.3
CC(C)C(C)O -315.1
CC(C)C1=CC=CC=C1 4.0 424
CC(C)C=O -215.7 165
CC(C)CC(=O)CC(C)C -357.6 396
CC(C)CC(=O)O -510
CC(C)CC(C)(C)C -223.7 413
CC(C)CC(C)C -201.6
CC(C)CC(C)O -344.1 334
CC(C)CC(O)CC(C)C  290
CC(C)CC1=CC=CC=C1 -21.9
CC(C)CC=O  207
CC(C)CCC(C)(C)C -253.1
CC(C)CCC(C)C -222.5
CC(C)CCCC(C)C -186.2
CC(C)CCCCC(C)C -202
CC(C)CCO -300.7 339
CC(C)CCOCC1CO1 -328.2
CC(C)CCS -114.9
CC(C)CCl -159.3 416
CC(C)CN -98.7 374
CC(C)CNCC(C)C -179.2 256
CC(C)CO -283.8 408
CC(C)COC(=O)C(C)C -542.9 424
CC(C)COC(C)(C)C -369
CC(C)CS -97.3
CC(C)Cl -144.9 590
CC(C)N -83.7 340
CC(C)NC(C)C -143.8 285
CC(C)O -272.8 399
CC(C)OC(C)C -319.2 405
CC(C)S -76.2
CC(C)SC(C)C -142
CC(Cl)(Cl)Cl -144.4
CC(Cl)CCl -162.8 557
CC(Cl)Cl -127.4 439
CC(F)(Cl)Cl -328.5
CC(F)(F)Cl -517.6
CC(F)(F)F -744.6 714
CC(F)F -500.5
CC(N)=O -238.3
CC(N)CN -53.6
CC(O)CCO -433.2
CC(O)CN  374
CC(O)CO -429.8
CC1(C)CCCC1 -138.2
CC1(C)CCCCC1 -180.9
CC1(O)CCCCC1  296
CC12CCC(CC1=O)C2(C)C -267
CC1=C(C)C(C)=C(C)C=C1 -36.6
CC1=C(C)C(O)=CC=C1 -157.2
CC1=C(C)C=C(O)C=C1 -157.3
CC1=C(C)C=NC=C1 68.8
CC1=C(C)SC=C1 75.7
CC1=CC(=O)CC(C)(C)C1  460
CC1=CC(=O)OC1=O -447.2
CC1=CC(C(=O)O)=CC=C1 -328
CC1=CC(C)=C(C)C(C)=C1 -43.6
CC1=CC(C)=C(C)C=C1 -13.8
CC1=CC(C)=C(C)C=C1C -46.7
CC1=CC(C)=C(N)C=C1 57.6
CC1=CC(C)=C(O)C=C1 -163.8
CC1=CC(C)=CC(C)=C1 -15.9 499
CC1=CC(C)=CC(O)=C1 -162.4
CC1=CC(C)=NC(C)=C1 54
CC1=CC(C)=NC=C1 63.6
CC1=CC(N)=CC=C1 54.6
CC1=CC(O)=C(C(C)C)C=C1 -218.5
CC1=CC(O)=C(C)C=C1 -161.6
CC1=CC(O)=CC=C1 -132.3
CC1=CC=C(C(=O)O)C=C1 -329.8
CC1=CC=C(C(C)C)C=C1  436
CC1=CC=C(C(C)C)CC1 -20.6
CC1=CC=C(C)C=C1 18.0 535
CC1=CC=C(C)S1 74.6
CC1=CC=C(N)C=C1 55.3
CC1=CC=C(O)C=C1 -125.4
CC1=CC=CC(C)=C1 17.3 465
CC1=CC=CC(C)=C1C -9.5 470
CC1=CC=CC(C)=C1O -162.1
CC1=CC=CC(C)=N1 58.1
CC1=CC=CC1  432
CC1=CC=CC=C1 50.4 530
CC1=CC=CC=C1C 19.1 470
CC1=CC=CC=C1C(=O)O -321.6
CC1=CC=CC=C1N 56.4
CC1=CC=CC=C1O -128.6
CC1=CC=CC=N1 99.2 533
CC1=CC=CN=C1 106.4 537
CC1=CC=CN=C1C 67.1
CC1=CC=CS1 83.5 433
CC1=CC=NC=C1 103.8 534
CC1=CCC2CC1C2(C)C 28.3
CC1=CCCC1 -3.8
CC1=CN=C(C)C=C1 66.5
CC1=CN=CC(C)=C1 72
CC1=CSC=C1 82.5
CC1=CSC=C1C 74.6
CC1=NOC(C)=C1C -20
CC1C=CCC1 7.4
CC1CC(C)CC(C)C1 -212.1
CC1CC1 47.9
CC1CC=CC1 14.6
CC1CCC(=O)O1 -406.5
CC1CCC(C)C1 -133.6
CC1CCC(C)CC1 -184.5
CC1CCC(O)CC1 -347.5
CC1CCCC(C)C1 -176.5
CC1CCCC(O)C1 -350.9
CC1CCCC1 -106.2 258
CC1CCCC1C -136.6
CC1CCCCC1 -154.7 250
CC1CCCCC1C -172.1
CC1CCCCC1O -300.7
CC1CCCS1 -63.9
CC1CO1 -95.4 430
CC1COC(=O)O1 -582.5
CC1OC(C)OC(C)O1 -631.7 235
CC1OCCO1 -352
CC=C(C)C -41.7 290
CC=C(C)CC -63.1
CC=C1CC2C=CC1C2 150.4
CC=C=CC 133.1
CC=CC -11.2 325
CC=CC#N 134.3
CC=CC(=O)O -360
CC=CC(C)C -61.5
CC=CC1=CC=CC=C1 144.1
CC=CC=CC 44
CC=CC=O -100.6
CC=CCC -27.6
CC=CCCC -53.9
CC=CCCCC -69.9
CC=CCl -12
CC=NO -22.6
CC=O -165.4 155
CCC -104.4 450
CCC#CCC 105.4
CCC#N 51.7
CCC(=O)C(C)C -286
CCC(=O)CC -257.9 445
CCC(=O)O -455.7 485
CCC(=O)OC(=O)CC -626.5 285
CCC(C(C)C)C(C)C -227.4
CCC(C)(C)C -185.9 405
CCC(C)(C)C#N 11.2
CCC(C)(C)C(C)(C)C -237.1
CCC(C)(C)C(C)C -216.3
CCC(C)(C)CC -201
CCC(C)(C)CC(C)C -181.8
CCC(C)(C)O -329.3 392
CCC(C)(C)OC -306.5 345
CCC(C)(CC)CC -214.8
CCC(C)(O)CC -348.3
CCC(C)=O -238.5 404
CCC(C)C -153.6 420
CCC(C)C(=O)O -495.4
CCC(C)C(C)(C)C -220
CCC(C)C(C)=O -284.1
CCC(C)C(C)C -198.7 335
CCC(C)C(C)CC -212.8 305
CCC(C)C1=CC=CC=C1 -17.4
CCC(C)CC -171.9 278
CCC(C)CC(C)(C)CC -196.2
CCC(C)CC(C)C -219.2
CCC(C)CCCC(C)C -199.3
CCC(C)CO -302
CCC(C)Cl -166.7 415
CCC(C)N -106.2
CCC(C)O -292.8 406
CCC(C)OC(C)(C)C -380
CCC(C)OC(C)=O  422
CCC(C)OC(C)CC -360.6
CCC(C)S -96.1
CCC(CC)(CC)CC -233.3
CCC(CC)C(C)(C)C -172.9
CCC(CC)C(C)C -211
CCC(CC)CC -189.5
CCC(CC)CO  315
CCC(Cl)CCl -191.2
CCC(Cl)Cl -131.3
CCC(O)CC -314.9
CCC1=CC=C(C)C=C1 -3.2
CCC1=CC=C(CC)C=C1 -22.3
CCC1=CC=C(O)C=C1 -144.1
CCC1=CC=CC(C)=C1 -1.8
CCC1=CC=CC(CC)=C1 -21.8
CCC1=CC=CC(O)=C1 -146.1
CCC1=CC=CC=C1 29.9 431
CCC1=CC=CC=C1C 1.3
CCC1=CC=CC=C1CC -19
CCC1=CC=CC=C1N 71.2
CCC1=CC=CC=C1O -145.2
CCC1=CC=CS1 86.4
CCC1=CCCCC1 -63.6
CCC1CCCC1 -126.9 262
CCC1CCCCC1 -171.5 238
CCC1CO1 -83.5
CCC=C(C)C -66.9
CCC=C(C)C=O  206
CCC=CC#N 119.7
CCC=CCC -54.4
CCC=CCCC -73.2
CCC=O -185.6 188
CCCC -125.8 372
CCCC#N 33.6
CCCC(=O)CC -277.6
CCCC(=O)CCC -298.3
CCCC(=O)O -475.9 443
CCCC(=O)OCC -485.0 435
CCCC(C)(C)C -205.7
CCCC(C)(C)C(C)(C)C -193.8
CCCC(C)(C)CC -219.9
CCCC(C)=O -258.8 452
CCCC(C)C -174.6 264
CCCC(C)C(C)C -213.8 438
CCCC(C)CC -192.6 280
CCCC(C)CCC -211.9
CCCC(C)CCC(C)C -199.5
CCCC(C)O -311
CCCC(C)S -83.8
CCCC(CC)CC -210.7
CCCC(O)CC -332.8
CCCC1=CC=CC=C1 7.9
CCCC1CCCC1 -147.7
CCCC1CCCCC1 -192.3
CCCC=C(C=O)CC  184
CCCC=O -204.8 205
CCCCC -146.9 243
CCCCC#N 10.5
CCCCC(=O)CC -297.1 410
CCCCC(=O)CCC -349.3
CCCCC(=O)CCCC -344.9
CCCCC(=O)O -491.9
CCCCC(C)(C)C -224.5
CCCCC(C)=O -278.9 420
CCCCC(C)C -194.5
CCCCC(C)C(C)C -179.2
CCCCC(C)CC -212.5
CCCCC(C)CC(C)C -200.6
CCCCC(C)CCC -180.4 225
CCCCC(C)CCCC -258.6
CCCCC(C)O -333.4
CCCCC(C=O)CC -299.6 185
CCCCC(CC)C(=O)O -559.5
CCCCC(CC)CC -177.6
CCCCC(CC)CO -365.3 288
CCCCC(O)CC -355.3
CCCCC1=CC=CC=C1 -11.8
CCCCC1CCCC1 -168.3
CCCCC1CCCCC1 -213.7
CCCCC=O -228.4 206
CCCCCC -166.9 225
CCCCCC#N 21.8
CCCCCC(=O)CC -338.6
CCCCCC(=O)CCC -294.1
CCCCCC(=O)O -511.9
CCCCCC(C)(C)C -246.1 325
CCCCCC(C)=O -264.1 305
CCCCCC(C)C -215.3 420
CCCCCC(C)C(C)C -194.9
CCCCCC(C)CC -146.6 220
CCCCCC(C)CCC -194.9
CCCCCC(C)O -355.4
CCCCCC(N)=O -324.2
CCCCCC=O -217
CCCCCCC -187.3 204
CCCCCCC(=O)CC -294.1
CCCCCCC(=O)O -536.2
CCCCCCC(C)(C)C -206.3
CCCCCCC(C)=O -345.1
CCCCCCC(C)C -181.7 220
CCCCCCC(C)CC -194.8
CCCCCCC=O -263.8
CCCCCCCC -208.2 206
CCCCCCCC(=O)O -554.3
CCCCCCCC(C)=O -340.7
CCCCCCCC(C)C -260.2
CCCCCCCC=O -291.9 200
CCCCCCCCC -228.2 205
CCCCCCCCC=O -260
CCCCCCCCCC -249.5 235
CCCCCCCCCCCCCCCC(=O)O -737.1
CCCCCCCCCO -376.5
CCCCCCCCCS -138.9
CCCCCCCCN -173.5
CCCCCCCCO -355.6 270
CCCCCCCCS -123.3
CCCCCCCN -216
CCCCCCCO -336.5 275
CCCCCCCS -149.9
CCCCCCN -193.9
CCCCCCO -315.9 280
CCCCCCS -129.9
CCCCCCl -174.9
CCCCCO -294.6 320
CCCCCOC(C)=O  360
CCCCCS -110
CCCCCSC -121.8
CCCCCSCC -24.9
CCCCCl -154.4 245
CCCCN -91.9 312
CCCCNCCCC -156.6
CCCCO -274.9 343
CCCCOC -258.1
CCCCOC(=O)CC  405
CCCCOC(C)=O -485.3 390
CCCCOCCCC -332.8 175
CCCCOCCO  238
CCCCS -88.0 272
CCCCSC -102.4
CCCCSCCCC -167.7
CCCCSSCCCC -160.6
CCCCl -131.9 520
CCCN -70.1 318
CCCN(CCC)CCC -161
CCCNCCC -116.0 260
CCCO -255.1 385
CCCOC -238.1
CCCOC(C)=O  430
CCCOC=O -462.7 455
CCCOCC -272
CCCOCCC -293.0 175
CCCS -67.8
CCCSC -82.2
CCCSCC -104.8
CCCSCCC -125.2
CCCSSCCC -118.3
CCCl -111.2 510
CCF -272.5
CCN -47.5 385
CCN(CC)CC -92.7 215
CCN(CC)CCO  320
CCN(O)CC -121.8
CCNC1=CC=CC=C1 56.3
CCNCC -72.2 312
CCO -234.6 400
CCOC -216.4 190
CCOC(=O)C(=O)OCC -742
CCOC(=O)C(C)(C)C -536
CCOC(=O)C(C)C  438
CCOC(=O)CC -463.4
CCOC(=O)CC(C)=O -566.0 350
CCOC(=O)CC(C)C -527
CCOC(=O)Cl -462.9
CCOC(=O)OCC -637.9 450
CCOC(C)(C)C -313.9
CCOC(C)=O -443.6 470
CCOC(C)OCC -453.5
CCOC(OCC)OCC -635.1
CCOC1=CC=CC=C1 -101.6
CCOC=O -370.8 440
CCOCC -252.1 175
CCOCCO  235
CCOCCOC(C)=O  380
CCOCCOCC -408.1 170
CCOCCOCCO  190
CCOCOCC -414.7
CCOO -210
CCOS(=O)(=O)OCC -756.3 360
CCOS(=O)OC -524
CCOS(=O)OCC -552.2
CCS -46.1 295
CCSC -59.6
CCSC(C)(C)C -148
CCSC(C)=O -228.1
CCSCC -83.5
CCSSC -49.4
CCSSCC -79.4
CCl -82.6 625
CF -236.6
CN -20.9 430
CN(C)C -24.0 190
CN(C)C(=S)S 64.3
CN(C)C1=CC=CC=C1 100.5 370
CN(C)C=O -192.4 440
CN(C)CCCN -36.8 219
CN(C)CCO -203.6 220
CN(CCO)CCO  305
CN1C=CC=C1 103.1
CN1CCCC1=O -210.8
CN=C=O  517
CNC -15.9 400
CNC(=O)NC -221.6
CNC(C)=O -248
CNC(N)=O -234.7
CNC1=CC=CC=C1 83.9 482
CO -200.7 440
COC -184.0 240
COC(=O)C1=CC=CC=C1 -287.9
COC(=O)CC#N -243.3
COC(=O)CC(=O)OC -737.8
COC(=O)CC(C)=O  280
COC(=O)CCl -444
COC(=O)CO -556.9
COC(=O)Cl  475
COC(C)(C)C -283.7 385
COC(C)=O -413.3 505
COC(C)C -252
COC(C)COC(C)CO  270
COC(C)OC -389.7 238
COC1=C(O)C=CC(C)=C1 -291.9
COC1=CC=CC=C1 -67.9 475
COC1=CC=CC=C1N  415
COC=O -357.8 525
COCCO -377.2 285
COCCOC -363.5 197
COCCOCCO  241
COCCOCCOC -519.9
COCOC -348.5 235
COO -127.8
COS(=O)(=O)OC -687.0 449
CS -22.9 340
CSC -37.4
CSC(C)(C)C -121.3
CSC(C)C -90.5
CSC1=CC=CC=C1 97.5
CSO -190
CSSC -24.7
C[Si](C)(C)C -239.1
C[Si](C)(C)Cl -352.8
C[Si](C)(C)O[Si](C)(C)C -777.7
C[Si](Cl)(Cl)Cl -528.9
ClC(Cl)(Cl)C(Cl)(Cl)Cl -143.6
ClC(Cl)(Cl)Cl -97.6
ClC(Cl)=C(Cl)C(Cl)=C(Cl)Cl -29.9
ClC(Cl)=C(Cl)Cl -10.9
ClC(Cl)C(Cl)(Cl)Cl -142
ClC(Cl)C(Cl)Cl -149.2
ClC(Cl)C1=CC=CC=C1  585
ClC(Cl)Cl -103.5
ClC1=CC(Cl)=C(Cl)C=C1 -8.1
ClC1=CC(Cl)=CC(Cl)=C1 -13.4
ClC1=CC=C(Cl)C=C1 22.5 648
ClC1=CC=CC(Cl)=C1 25.7
ClC1=CC=CC(Cl)=C1Cl 3.8
ClC1=CC=CC=C1 52.2 593
ClC1=CC=CC=C1Cl 30.2 647
ClC1CCCCC1 -163.7
ClC=C(Cl)Cl -9
ClC=CCl 5.0 460
ClCC(Cl)(Cl)Cl -149.2
ClCC(Cl)CCl -182.9
ClCC(Cl)Cl -151.3
ClCC1=CC=CC=C1 18.9 585
ClCC1CO1 -108.0 385
ClCCCCCl -183.4
ClCCCCl -159.2
ClCCCl -130.1 438
ClCCl -94.7
ClCl 0
ClP(Cl)(Cl)(Cl)Cl -374.9
ClP(Cl)Cl -287
ClSCl -17.6
ClSSCl -16.7
Cl[SiH2]Cl -320.5
Cl[SiH](Cl)Cl -513
Cl[Si](Cl)(Cl)Cl -657
FC(Cl)(Cl)C(Cl)(Cl)Cl -320.7
FC(Cl)(Cl)C(F)(Cl)Cl -506.3
FC(Cl)(Cl)Cl -290.7
FC(Cl)C(F)(F)Cl -701.6
FC(Cl)C(F)(F)F -915.5
FC(Cl)Cl -284.5
FC(F)(Cl)C(Cl)(Cl)Cl -489.9
FC(F)(Cl)C(F)(Cl)Cl -716.8
FC(F)(Cl)C(F)(F)Cl -937
FC(F)(Cl)Cl -495.8
FC(F)(F)C(Cl)(Cl)Cl -734.9
FC(F)(F)C(Cl)Cl -735.3
FC(F)(F)C(F)(Cl)Cl -920.1
FC(F)(F)C(F)(F)Cl -1118.8
FC(F)(F)C(F)(F)F -1350.5
FC(F)(F)C1=CC=CC=C1 -581
FC(F)(F)CCl -737.2
FC(F)(F)Cl -710.3
FC(F)(F)F -933.4
FC(F)=C(F)C(F)(F)F -1151.7
FC(F)=C(F)C(F)=C(F)F -1032.9
FC(F)=C(F)Cl -505.5 607
FC(F)=C(F)F -675.3 255
FC(F)=CCl -315.5
FC(F)C(F)(Cl)Cl -693.9
FC(F)C(F)(F)F -1100.4
FC(F)C(F)F -882.4
FC(F)Cl -482.8
FC(F)F -695.9
FC1=CC=C(F)C=C1 -306.7
FC1=CC=CC(F)=C1 -309.2
FC1=CC=CC=C1 -115.4
FC1=CC=CC=C1F -293.8
FCC(Cl)(Cl)Cl -299.5
FCC(F)(F)F -895.9
FCC(F)F -730.7
FCCF -450.4
FCCl -263.7
FCF -451
FF 0
FN(F)F -132.1
FN(F)N(F)F -8.4
FN=NF 82
FP(F)(F)(F)F -1594.4
FP(F)F -958.4
FS(F)(F)(F)(F)F -1220.5
F[Si](F)(F)F -1615
N#CC#N 310.1
N#CC1=CC=CC=C1 215.7
N#CC1=CC=CN=C1 277.7
N#CC1CC1 182.8
N#CC=CC#N 340.2
N#CCC#N 265.5
N#CCCC#N 209.7
N#CCCCCC#N 149.5 550
N#CCl 135.7
N#N 0
NC(=O)C1=CC=CC=C1 -100.9
NC(N)=O -245.8
NC(N)=S 22.9
NC1=CC=CC=C1 87.5 615
NC1CC1 77
NC1CCCC1 -54.9
NC1CCCCC1 -104.0 275
NC=O -193.9
NCC(=O)O -392.1
NCC1=CC=CC=C1 94.4
NCCN -18.0 385
NCCNCCN  357
NCCO  410
NN 95.5 23
NNC1=CC=CC=C1 202.9
NO -43.5
O=C(C(F)(F)F)C(F)(F)F -1433
O=C(Cl)C(Cl)(Cl)Cl -239.8
O=C(Cl)C(Cl)Cl -241
O=C(Cl)C1=CC=CC=C1 -103.2
O=C(Cl)CCl -244.8
O=C(Cl)Cl -219
O=C(F)F -606.6
O=C(O)C(=O)O -721.4
O=C(O)C(Cl)(Cl)Cl -433.7
O=C(O)C(F)(F)F -1031.4
O=C(O)C1=CC=CC=C1 -294.0 570
O=C(O)C1=CC=CC=C1Cl -325
O=C(O)C1=CC=CC=C1O -494.8
O=C(O)C1=CC=CN=C1 -221.5
O=C(O)C=CC(=O)O -679.4
O=C(O)CCC(=O)O -817.8
O=C(O)CCl -427.6
O=C(O)CO -583
O=C1C=CC(=O)C=C1 -122.9
O=C1C=CC(=O)O1 -398.3
O=C1CCC(=O)N1 -375.4
O=C1CCC(=O)O1 -527.9
O=C1CCCC(=O)O1 -532.4
O=C1CCCC1 -192.1
O=C1CCCCC1 -226.1 419
O=C1CCCCCN1 -239.6
O=C1CCCCCO1 -396
O=C1CCCN1 -197.4
O=C1CCO1 -282.9
O=C1OCCO1 -508.4
O=C=NC1=CC=CC=C1 -16.2
O=C=O -393.5
O=C=S -142.0 209
O=CC(Cl)(Cl)Cl -196.6
O=CC1=CC=CC=C1 -36.7 192
O=CC1=CC=CO1 -151.0 316
O=CC=O -212.4
O=CO -378.7 525
O=NCl 52.5
O=NF -66.5
O=NO -78.7
O=O 0
O=P(Cl)(Cl)Cl -558.5
O=P(F)(Cl)Cl -765.7
O=S(=O)(O)O -735.1
O=S(=O)=O -395.7
O=S=O -296.8
OC(CCl)CCl -318.4
OC1=CC=C(O)C=C1 -265.3
OC1=CC=CC(O)=C1 -274.7
OC1=CC=CC(O)=C1O -434.2
OC1=CC=CC=C1 -96.4 595
OC1=CC=CC=C1O -267.5
OC1CCCCC1 -286.2 300
OCC(CO)(CO)CO -776.7
OCC(Cl)CCl -316.3
OCC(O)CO -577.9
OCC1=CC=CC=C1 -100.4
OCC1=CC=CO1 -211.8 370
OCC1CCCO1 -369.1 280
OCCCCCCO -461.2
OCCCCCO -450.8
OCCCCO -428.7
OCCCO -408
OCCCl -266.8 425
OCCN(CCO)CCO -558.3 316
OCCNCCO -397.1 662
OCCO -389.4
OCCOCCO -571.2
OCCOCCOCCO -725
OCl -76.8
ON=C1CCCCC1 -74.9
OO -135.4
OOC1CCCCC1 -214.9
S=C1SSC2=C1CCCC2 156
S=C=S 116.7 90
SC1=CC=CC=C1 111.3
SC1CCCCC1 -96.2
SCC1=CC=CC=C1 91.7
SCCS -9.7
[SiH3]Cl -141.8
[SiH3][SiH2][SiH3] 120.9
[SiH3][SiH3] 80.3`;
})(typeof window === 'undefined' ? module.exports : window);
