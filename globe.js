/* NodeGlobe: an outlined globe filled with nodes. No dependencies.
   NodeGlobe.mount("#element", { places: [{ lat, lon, title, text }], ...options })
   Colors come from the --globe-* tokens in styles.css, so it follows the theme.
   The places themselves are listed in index.html. */
(function () {
  var LAND = "ooBbIFFEA?BL?HDBC]K oxAnF@DEDG`@CBIEOLA\\IHCL@LEDAFSFEFUHABB@IHIXEBAGGFCCATSJ[d@@VI\\Lt@FRVVHZJND`@FD^@RNL?E@@DRKAEHDDCGCBCZPRGT?RIJM@OLOE??CTBEKFOFPN@AEG?AMGK@SJRNFHLADFAHEE?BKHMFABIACZIJ?TIj@B^JZ?`@LLPfA@FF^LZA\\M?OG@EG?]JUB]LSBONUCACHCAFQEHCAADC??GN]GS@OEMAJKMg@UM?a@MI?[GOUIGBMCEMMKT?IC@ACFGAEWBFACG@@@C?EECG@DCCCG@BGGGABE?AIIBEIKDML@JIII@ADAEEB?CCAFGGOIE@EGG?CEBGIABS?EC?IPECA{@RQGBFC?CBC??ECAGDFH?FJ@AJHRu@b@OBCFOFIAECKYCS@YAQECBEEECWECEFALEB mnBzIEDAFLBLCCKOA seBrKSJa@XABH?^SNWA@ ynAOIKIC?HFFKHPE@BAHGLLMDYCMGG@FAHDD?B gj@t]GA@DOCE@BBJ?G@@BPCFBCSCF sf@mq@PAc@GUDf@B gc@aq@PGk@BXB zNik@?BNBb@?GGk@? ybBxDM@GHPADEAC ihAgD?Ee@c@GOANPJFJTP qkAgFM@@BDHNFAWBEKD }kAuDLMIEAOEAEBFPAJBB {lAaFG@EPB@@C?FBC?KFA@KEB gmAyFED?JCHLC?IJG@GQ@ mjAmGI@ED?HDFPWGA o`BdCDBFC@GFG@IGBQT s~A~ADC?IFI^QAAWLSNAD@F quAdDP@IOMCCDHJ cpAx@OBEH@DRKDBJEFBFCBD?EEE_@? inA|@ED?BHBJG?EO? wkAjDb@DT?@CAEMCOFKAE@KIABBD _jAzDOLH@XMSA {hAdDM?CFJB@CXFDA?IGAODCAFIE?AB {gAjD?DLACA?EECE@@D cgAbDEBJFJKQ? gaA`@GNG@@HLEBKLCGGC@CCAB oLcp@e@FFBc@Bh@H@Eb@@OG\\K[A {e@oq@TFb@CGCq@? s\\qq@YDRC^FVCq@E m^qq@[Bx@DCBX@TCq@CWG m^gj@ZHJEMIYD ek@ul@N?IGK?KDP@ }x@yp@^Eu@@TB {eAom@JDXEKAY@ }MeUc@BABIC@DZ@VG?CE? sMkWMFIJ`@QIA qTgUJDCDTFLGKG_@C {F{a@LRPQKECDGGG??D }@{WG@FFLEOG@B jjAbm@FHX@RKEAo@@ |mAxl@SFH@YAMHbAI@GS? jh@`q@^Kc@@BH `m@bk@NF`@@DA]GGBCCM? h|@|k@@BKCEDQGJF[A?DHBl@AlAGi@EGBWCI@ ni@di@NDDEYQBP noBuk@_@?QDhAFAGUE xc@`_@KDGCAD`@H@EMK dVx`@OBIHD@NKTEQ@ bm@`ZJAG[I@ADFFGDFF td@d_@SAJJNBDAOEFAGAFCE@ pm@t]@PDECEDFH?KUG@?D re@u]VA\\M_@BUF?B de@u[CABDGAGIIDPFNAAIQO?LJF ho@qJQDCDLADDTKGCK? hh@oJIBHDTA?IU@ zf@a\\c@@HB?BHA?CJ@NGGICJ hl@sXKAXFN@GEYEBB }}AtAI??HFDAFJ@DDLFN?ZKAC[?EIAHI?SK@ME@ qnAfDd@PRNNBAM]Sc@EE@ syAnXYFe@EAX@CBVB??EBA@BBCFNPACCLGDMED?ALS@ME@ i{@uq@[DLJdABj@Ge@Kc@EYB a|@cq@?FQE]DLRvAEd@Ge@Ku@A i_Aqp@HH[E]JvBHm@YM?AAI@ qvAkn@MBMImAJZHVEAGJ?OLJBHCl@?JDh@IEI]IYF {wAem@UDCFjAC[IU? wzAcn@oABRF\\?j@GGGEB ikBxTAAQFEJB?GH@HOF?MKTWFMGI@J\\FAF@DRNRLFFGD@KUZQOIESDME?FCDGC@?GHECHLQCCD@JQEAEH ekBxXOG@FCEE?DBGADDCDTXJD@BKB?BTCCBRFF^TLJ?L?PIL@ACF?IEDCCCE@BEQGIKOCc@W?BIUGEGMGEC?BBGJ wmAyDEDBFGFARFD?JFS@?DJELFF@IDBNI@KCGHGB?@FDEDBBEHPBCEOMEIIID@FGCCGE?CGK??OIH ujAsJMDIC@NEJFPHDBJGTGD?CGCE@CHCGIDDBEHE@?FBA?CJA@GJI?LNMHDLC?GEGDEBFDGD[KB?]CQIA mrALK@A\\EHAEAFGFG?QSMC?EOEe@NO@mAZYR@Ja@JGD?FPBGJOJIRKAAHMBB@ABSBH@CBDBHEf@Eb@g@\\IFBFECFF@ABZ?QDED?BND\\ATSAELDBCDDCMFEIAJEE?HK?IB?AAB??CNKh@GHGCCPADEAGFNFBBONIM?IGIBCI^@FKPCEIUIUD amASHHJBNCn@?FB@PKNIAGIG@WECB?BHAJLPDQR?LIHADN@@DF??MLKCMFAFBAt@N?BECY@IJ?@OIOCSCCAB@OKUE@IGa@HS?YQABDH cbAvBQDGHa@@GIGDYBIN[@?JCFXIb@?j@KZ?ZE?EDCPAIEEKY@ i{@gBS?MNAD[PORGD@ECAIJKDEJKBHFOEGBADFB?FEDMBALED@HMCKLBH@j@FEBBHC?Fz@u@LSJ[JOHGJ]PI@GJOJCNQFQG?QF _hAeCGCIJBFIC?FGAQFBDN@@BEFN@BBEFL@SXDDWRHBJEABHLARLFBCADHHA?@DCDBB?HDHXJFSJD@ED?DEBFPDBMNB?CJ@Da@LIACDCCGFG?GCMIIEBYFBCCOC?AE]IS[SGG?CCBCICQ[?D ki@sn@~BP`@LV@ADf@Pl@AHGm@MHAQGJCM@{AWaAA_AKWDTH qa@yl@U@TXm@VH@LA?@t@C@EK?NG^?FECESCKQi@A gxA_a@IZ@T]`AJKR?H\\SXBF@KLAHNDKG]DMEq@HUASMACIFGIA {xAqZQBMGDJCFIAb@HNPXKPDHEBDQHH?LD@UIG?ES?GW@QCAe@Z gwA{XE?@LGFCPHRHD?RFPEHFB@DJBEKDA@JFCFLBIHHT?CCF@@GDFGFJ@JLJIEKLC^HN?BHFEN@AGG?]Um@CABKACIKKAMIAFFEDUGUQGOEMFEEOGIC?AFGAAEFAACE@ _sAmTC@AFHJJENLDA@IF@QOEBMGI? _qA_TI?BDG?AFL\\B?FFAMB@?FHCG[DGAHBADB@IEBFEUMID sjAcMBLJO@SQYKEEDHb@FJ idAoKADRXHBNE?OKKYAAAC@ _q@cEMFWh@DPPFJCBKB[ABE_@E@FE }]vFGLIp@BFDIB?ARFL?Tj@`CHF^DTIDM?QFSCSECKYFq@GMAIa@ICBAGGECBEKABEGC@BEAMG?IG?OGGED lbBzp@v@An@ISIQ@aAR |j@xp@ZACI_BMfAX f[fp@a@@?X|BJzA?SMU?g@KW]i@C}@H?DXB hd@dq@PJh@AFCV@p@GgB?SKQJ xj@fj@c@`@APRLfA@AEq@A\\@BCUC\\EJDPABFZGUGOB?EY?NAEAm@CIB?CXCQEM?h@EFSa@EEF fj@|_@K?GFDBWLUHSBDBR@jBGACSAIBJGGIAFB?GDI?GDECVIOIN?DCGEDAI?GEEB br@oMg@DIHK?WHGDD?A@CACDWB?FO?MHPDr@?KI@CPCJOL?b@M@BHADCGA@CP?XNP?KC@EGEk@I aLcq@[BMIADYCq@BED^Ht@B?Cz@AQCp@CKARA[?EGYD oI}p@S@@FMCEDe@BOFj@Dp@b@t@Qy@Gv@@FCaAGBEZB?EL@@D\\Bn@_@{@ATD[DKIa@N@SK@ _EqXCFBXH?@BF@Fg@I?IGGF }DwYAJFNFCBOMEAEAB wH{VHLCFBFt@UEGUBc@C |_@uj@OD`@DJAGATCIKa@F nnAs^a@DMNQFKLJ?VGEGLDFIJ??CGARC@CL??EG??CJ@BCGCMD ~k@iKSCSBEFI?FBQBEFDDJC`@@FLLKZ?FBJGEE[DGCFIAELEICQB ~]BW@FTF??BDADDL?DKCABCCKGCK@ |@qc@RPg@AEBNPLBK@TBW@QFIPUJCHNASFDFUAKB@LVJS@?BVF^AJDRAF@DFHCZD[UU?MIPDTEN??CWK@GJ@GEWC?AG@FCEKNGKIf@BBCIIBGE?BEFDAEJPI]HDFCGC?OACG?BCGIe@@ nCma@UAGFBBG@NHETDLh@D?BPBH?ECJ@IEL@GEHA_@IT@SKVCIGDABG_@@GGLAIGKC?DGGEBB@ noBcj@UBOHDE}@P@DK@@LIDEC?DECLMO?I?@DACM?HAWBi@NRHLCCD^CKBHDIBPBMFHADB@CF@`@GLMRAX@HIGGFBBCLFGHVLPBh@IMDRC^D_@C?DYCEHIAIJBBUNHHh@ICBtATHFb@LBFVKf@BPHAKXF@DHEFBFA`@d@GFECI@FJIRH@BAGED?JFFJGLHDN?LD@TFAPDBAFVZNTsAG_@OIAI[CkAq@_@GI[WCRCT@BRLAj@TCGJ?IQ~@Bv@d@BDQ?CDV@JAJD\\?BCWARGN@PEHBA@F?@Bj@CHDFCz@BlAj@RPn@V?BK@Q?@NI?@GKAFBIBHFMAIG?HCOU?_@RBDFAIDBFGBRZALH`@zAzA\\PNBPC?GFBACB?JLHA?FPJ@Nh@TBJQHU^CVFLL@@BLA?DDA@D@ELHBGEADGIMDODAECI@FQH@DEFDFCCCH?GIIAFACMJEBBBG^F^P@CKCAEH??ASSHIJ@LLTFFJV@@LWFCNM?IIIAODU@FJFCTFBHFAABTVUHK^SPB@VGHBMASLCF`@LEAABMCOFJFGAA@@FH?E@BFADH?FDJXHAEHFBF?I@?JFAADD?DJP@EDLJH?FL^DBC@DD??BFAAAHKBBCLF@?A@DF@BC@DFADBJ@FDBABFEFBBF?BKCKFC?BF@HI@DL@JJHAADDFHFFPQT@@[\\C?OPI\\AXB?AJDL`@PDE@DDACBD?EBBBHEIJB?JGGJLDFHD?C]LGLAAEBCDB@KHMPIN?AMFCJB?VNd@ARI?CLEDCTBK@BCFKDI?a@^EJ@b@KJEN@@BC?@HBj@_@?GJMJo@FI@IB?LQF@@KI[@B@MGSD??]FO@D@SBCBUAKD@BKFE?LFBBEAFPL@G@DD??GBD?KHHG_@Ja@@FFIEBCCFGAAHC@B?IDB@G?DFIF]FKJDDS?BDAEBBHCFFJ@AAED@AGFL@I@JDG?FB?B@@I?FH@AIDEEDDDRJAHBFJFR@?BC?XX`@V@HRDDHFADBBJC^@C@@CBJh@A??RH?FLADG@R@DLJDPODSZu@He@Tg@Fi@AGBA?CC?DICQDOIEJ@CEB?ACC?JAABDDEDDDRHHA\\]WEEINDPEFIGEJD?EJ?FQHADMD@G@b@BJCt@DPE\\?VEHADSDEJ?\\JPCVQPE\\m@HBJIBHN?AFFBG?M`@[R@LMV?KCKECCDANDH?DODIC]?m@k@?ZCHKJ_@FSVXd@DCDF@VRBFNPBFNR?\\HFD?Hv@TLHL@VHTBLHTBFADKD_@BEAYHQJKPc@TKFKDQAMJURKDI?If@u@JAG]Nb@ROLY@DELORIXWh@KJD@CPUNIR@REXULQr@EFAGEHSFk@j@@FNHMAUTK@QGO@OIu@EMIIBDZCCCBH@@Pv@`Bf@f@l@^`@d@JPH@@FJD@JPZFZMPBHAH@FG^QLBJCXBDC^CA?DBNNPLJ^JJFHNHBRNDAMt@CE?B@d@FHj@PBFCDCC@LFZVVXd@h@b@XJN?BDJ?FBf@CNFX@HDVG?ED??B@KHQGE@O\\u@Za@N}@?c@t@wA?k@CEKi@UYASNi@GE?ETm@OCJ@DCFWh@i@G?HAJUEDC?FEFMC@GEAMGDCCLGE??IB?GOAWDMAA?CDBFC@IBA@B?EDA?DR@BCABD@@EADDAHBJI@IACD?EAF?LMPACCn@HFDJ?l@RVEC?BE@DNCV@C@N@^JNCNIr@g@NE?GF?FKGCD?AEJK?GLEBKDC@B@E@@BC?EEAFCGCNB?AFCAAJEGAF?AOE@SCR@FICAB?FKDCGAIOIc@?SFQCA@?CMLQBBCSIMIWSQG]QIMWYG[UIM@YKWMM_@MSc@KA?DMFW?GCCDQ?_A[q@GS?IDWI[Bc@GABGACHKGABJJKTRRCHG??BEACFUDS?e@HIRi@HUJMAGGCEDMCG_@M[DCF_@BEH_@?m@Lg@OO@CBBC@BEBCCEBU?OIUs@GEBc@GIBAJDLCRJPB^OJABJL@HABG\\?MEP?CCFIAEPEAEEDGCDCCCDGCEN@AIIGm@?BACAOALC?Ek@@SKUE_@AEFO?EFGA_@HSCQ@[MDSt@_@h@QECE@GAEKKALIMA@AQC@EbALNHCEDBAHIFUABDP?^LHCCITEWI@Cb@CCAFCS?J?BKAHDANBJLJB?PJ?@CD\\H@BLFBMPQF@B\\?XPKIL?RGXDADGDJCCDHEEDD?HKD@?HMNFACDH@[JAHJCH@IFDBHCITHGBFFKBDBC?IJIMGSDGANEX?DIEAD?HERUE[RK^KM@NIPANMEARSB?FHFMEAJCPFCFDDCHWJGPIHMDS?DFi@NIHBFFIRCFNKDAFJBHPHAKQHUNC@IH@CAHADGLAZSHAJKDQZIt@Xf@INFDFCPp@TC@VVAFGDLHBLPBHJl@@VLNKCEB@HIPDV?A[C?H?@EIGDFFAOg@BSCIHQ]KKBY?kADIEGe@KHLMAKLCDG?GG@NADE\\CFCGCDAG?HA?A]EIDYCHSK?CD]?DAACWGGO_@IO?LAO?DGOSMGYAG@?GG?G?CDACCBAIWDVMGCDOJEASI@IC@EDDHAEEOAWIDTKBXP@HID@BU@@FI@WKG@_@NNIKBiAQM@F?GDK?a@WHJK@Ba@MSQASLOEAUL?DOg@Go@BCGC@OEU@HETC@Ef@DACNDv@H@GFBAGVCCSHSGKOAm@]OC@ILGj@?RJDHGDLJj@L@DJ?ADJ@Bb@O@SNRFK?DDXFN@M@B@F`@HJRAFBBJX?AEHKE?AE`@c@CMJABKFNJAZR\\?TI?GI@EAHAIGVD?GSCHAYKNBTLAII?JEIEH@@Gc@AC@KCBCBBh@?@CEAFGc@?Z?BE]CH?ECU@KCZ?QGSDFGIGi@@KIXHHEe@Q?E[EN?QMBAWCP@AGOCDAGCYARAKEKDDIF@@AWGED@G[ATAc@SKBDCKCIA@FMIBJKC@GOAKBJGYCMF[SSBNLa@O@HGAMKM@HDEHKMi@HJD\\?QFICYBIESDN?CBU@FDKC_@?yATWHGJPLVDZ?n@EfAOc@ND@YDDJKRo@JME\\MEGy@JKCJOo@QS@QFEQJGGSPGs@BOLV?JF_@JWCCKQA?C_AKG@EAFA]GM?L@AHJ@_@@IGa@?g@G?JK?CESELKMCaADuAVKMJ?PKHAB@GULGa@KUYi@@YBPVOH@f@SHHL`@NADNBDAEA`@ASFi@@u@]FKMI[AMH?LKBU?XCGIDK`@Ej@?BKMOVOe@MBMOBDVG@aAFr@MFEk@?NEUCQ?m@L[?PT?BMKCPKGHKEKt@OBU}BETHQDNGa@E^IWAZCWC?GmCMV?GCm@?ABO?k@EUBDBEEPGu@@JK_AMe@Dd@D_ABRFY?ICy@?w@NFDRCWDNHnBZj@NqBQT?KEW?KDQCMXHCQOwA?G@HDYBw@@UEBGUCi@HGCM?[FHBMBPBQ@?D^EWJEAEBL?SJWFa@WSHo@Cc@HEIc@@JIOCR?@Ag@EDEmBHf@Bq@ALFDEJHi@Kk@@IDRB_@BHD]AQHcAEw@BWF@LUBGLFFMG@Ia@EiABSCa@PQ?IENIEIw@Ds@AqAP u^i\\ZFJF?BVBNVKFCHAE@PCDc@d@QHN@BPBDBAAZSDOJQBg@EC@@i@BEHA?EG@@GHA?BDKCKSFIAEGPSN@@NFMAQXGHSHCACU@HGGIc@@FEGUDENBPEHB tHkh@QCHDKHQ@?HXLjAP\\CRE\\@?EK?KEJ@IEJ@DE\\Ai@AACL?MCt@AK?BEO?H?EGUDHI]FDDKFQOMDMGMHBIMBGCM?EEMD wgBxo@XBDCQ@KCA@ mgBho@m@Bt@FBMK@ lRzp@ECWDf@?@EKB zKdm@AJLGN?[I?D `i@tp@XAQCGD ub@gq@@DX?[E dn@n]AOCJDB pj@ha@W@@BKFVG?DDAHEEC s`@{FM?NDFCIA egBfHAFEE?LD?BC?OAB sgB`IGDDBDMCB }bBhDZSQHIH maBpCF?JMSL rm@j]D?DKGACL pl@l`@MDJD?CF@JIQ? `m@vZDBCLD?HMKIED cfAlCL@FAGCS@D@ tjBlGADD?DEI? ocBdDKXJKBKCA adBnEG@EDJAHIGB saBbD?FBEF?EEEB mtArGC?BDCBJAAEEC?@ spAbFMCCBJHFE@GCB _uAhUIBLBPCOEE@ clA{D?KKY?PJR {lAcEHBDCIGEF ilAuFEHHGDD?MID wlAoGFACGCH }zAf@E@P@CCG? ssALI?IFH@BGDA usA^[BL@LE opA`@?DB?HAMC {pAXDEEA?F wpA?IDD@FEEB@@JCKC ioAi@DCGE@H wnADCHD?BEEC coA`@NACEKF esApB?JD?BCAE@AGEAD asA~BBFB??KGB _lAzABHCBJFEUCCAB skAhBD?AIEC@L cmA`@EBP@@AACK? _lAV?BCCABDB?EDD?GE? aqA~CB??EIKADFJ gnAxCDDL?CEO? {lA`DIBL@CE ugAlABB@IEE?J ubAiAB?AABCCCAH sbAz@@BBAD@AKI@?D }{@]GH@FLOGA _}@b@FC@KC?GJ@B i{@o@NGCAKH iSaq@R?i@AT@ cc@}q@DFf@Cm@C ea@uq@{@DZB^A?G sc@sq@?BZC[? m`Bm^HDBEQIBH {{Ai[PDNJSSG@ICBB kzAyZG@VLOO }mAwS@AACK@JB }x@eFBGEEAWCAFf@ ww@yLD?CCBIGD@F f`B{JDA@KCKKDGHNH x`BaLI@FBDEC? dIwPFFBEOEBB uWzB?DDEAICH ac@xKFAGG?H {a@hLF?@GG?AF mDkACBBFBACI po@mN?BDBFECA?IIH rr@oLFBBCC??EE?AD be@iEP?GCBGOA@L j_@ZEMCC?HHF `^EBDF??CKA `x@?INDBFAGEHKE? bu@kk@SCOBAKVGKCSBZMGESBVEi@Ic@AYPPHKCDJSEACWH@IWBPGUAi@DLLOGO@PDI?DHUKDFICIDEGYBGDZFe@EVLKA@FOK[AOD`@HYCADKGQHh@Ds@Bl@BW?@DZAs@FBFMCBHIEIFIE@BWBBDLAa@BLF_@COFN?IBD@LAKFJ?@FNE@RLE?CDDNMSIZDACF@PIBDLCIJXEI@EHOBGJACGDECIB@BG@H@WJDHHKIPH?AD^M?BVKCDVGy@^DDl@GRI\\CCAF?LEKCTCRKCCNBJG?DR?VDTE@GOK]DEFDIk@CNMk@U^[HBJECCd@D?EQCNEECP@LKXGDBKFL@j@COFLCrAAJIZDRELKo@@t@IK_@]Ks@A^RIPWH^F lj@{r@}@@h@BaBAGD]?GBrCRmAC~ATTAGDb@@]?NDz@ASFdA?o@FpA?sAFf@BWBNDf@@HHh@@TC@Dm@?EDW?DDn@Fb@IEB`@?DC@DN@ZEBBNC?BP?@G?FTAAEu@GRK[?a@FU?QIj@FJGYEJENFJ?EC`@@OKc@Aa@@]Cr@?OAv@M@Iw@@_AJp@MyBKb@Ac@GpALd@@GCr@DXC}@Gp@@d@D\\CuAG|AD@Ei@Ct@@ICd@?gAI}@@^Ca@CmBHz@I[Gm@@VCo@?]FTIu@?a@D@Ge@BBC_@@ |y@{k@YH?F[LL?EBPDq@BNBSRQSYHCHH??FQLOEQWOAJS}@BF@[DJDMBXDYPBFd@LTKJ@QBEHL?RGT@MF\\Nl@K^A]BQHg@@TRLBFAA@PABFJ@x@IAB[BD@MAUF@D^BIBL@ADLCEBLDE@\\XBZMF?FCGQ?OZFFk@Ec@FYNc@FIDBBECW?]BAh@MJBBUFEFHDOCOHFIGEGFCEDEKIJa@LMe@KYUF[^QOSG@?GDA?MJ?MOJMMEw@HQGSF@DK??BK?DBIBU@EBIABPR@S@?JG?BFL@]AEB?HJDKCGG@FEEAFYOGF?GKEDACEI@FGG?CIE?DDIAGLIBJ@O?EFJFQCLHOCID?DH@K@KF@DTAUFDBE?@BWBADFFOCG@FFIGIFOAKDVJb@DEBBBo@OFAQ?EFFBC@OEIDCPH@K?D@EBXL\\B^R^BRCjA@PPP@ZRXEUD@HXPz@XEBLDUGGKUK_@Ga@[k@MUCWFB@E@@DRFJCNBO@EBKAE@JJI?EPa@JOEKD@BI@r@J?BL??BVNJECOB@a@OED?CMC\\?KGDABDTF@CFDLAAFTFDA@BD??EFJRBJRCBFDKHG?@ECFNB?CHBACDA@FZ@TH?GDLE@@J?CNT?CJGGIFB@DKTPVCOB??GF?ECDAGOLBCPDAGFPECIDHSHBBJIOJBDDCIFRCK@CDI?ITFQAJDCHD@C?BK??DCEABFFNAIBDDDCABI?ABPB@AHN@E?DNBTRLB?BBAABLRAZOX?JDQOf@@RFJJ@?CC?PO?KB@?GD@FKEEBC@D@AAUXWXFDKB@LCG?BAPBCERFCABG@DN?LBLAADICADCA?BDBMFBBRIAFFCDBHCAELCFB\\A?E@DPDEAHCADRND@CAJACBNFA@DB?HFCEDALEHJ^Bb@AHIH@D?EFGCFc@v@@?M@MHi@IG?IBCA@EMIE_@e@KWB@CG?CB?FPZE?DBC@FR@IFFEBB^JLE@?CIDGCO@I?GCS?MBIFD?EBE?@CCBCBBBCHDJ?X@EBNADBDKRWZEA@AGDG?]OI@YFSV@MQOG?AOB@EIKII@B@A@EIO?a@UE@CDPFGPHPINGCAIFO?Ia@I?CF@@EEEGLO@GBELe@AEDOB[GJAo@ARBCFCACFCCGFAEOHFNF?EBUC[PEFBPEIG@OJ?LCIUDAE[@E@@FGGQFKH?@C@ADCCAHCCEBIf@MFAHZXLXLBO?SMCPEBUEDRGOIGC@AA@GGGM@?Ce@NCDCCGBCFDBA@EC?BDNIM?DOGe@H]?]NYVa@DMb@?RHVh@j@?AN\\DBBGBBBNCl@Db@FJBXV^?NLDDJR@BE?DZ@?BPHH?PFTNBFH?EBDLAPBZPNVd@TN@EOEMU?AF@DG?NLJL`@\\^LBNAH@RGJ?JO?IEC@IDb@CFULBHMH?JNTLDx@JVC?FCBD\\VDXIBBAVKDKECJFBHGHBMDRJDZJ?LDLNADMJQBAFFBG@`@TFRF@FEDBKBHBHJEHF@I@KJNA^JBRD@PEBCICADKMTDBFJEGGWCVAFJHEIEP@DII@SEAHCA?KLCKDPBLEEA?EPCDGG?AEOHAGDDBCCAJEKCDGI?DCCGDHBAAOEAH?@IW@DGHDHEKAFCEC@GLA?CHBABDCOIBEQACG?LF@G?EG@NAUO?HGMIJGCQEE?MG@@GDAIGBBHCHDHMOe@He@IASi@Mo@Be@GUBOQs@Cu@BEEICYD}@PMBGfAe@NOHMCIRY?GFGVu@Vc@TMCIFQAIWSEK@I@F@ADDLICA@SGIC?BCIK@KWG@GCCC??KOEMWD?@ECIBOEEDGAGR]EEEDDGD??@JIFADFNFILNDDMBDFIRCBBFKB?CDDA@MPG@EJGGHBBHEBGAGBCCCf@c@G?BID?BBLAC@f@MPAz@m@GDPG@@C@`@HtA]TO\\EHIRIJMBGGCBCEMFIBKf@e@E?HADIE?NGB?ACF@@GEEBCTM@MJATSPa@AId@MEd@a@^CJOTC@@ECBEPKP?JEBACQN@DHDFM`@W?ODKJGBEFBZSMCCBBCEIPSNGb@eAPG@Eh@K?IXWAKJE@EAEEDBIOAP?@DHCACNM@QJKEUFYGQAq@O?PACGBCEAD?J[e@DABFHKI@JFBG?GQHGCGLEEEF@AGDDFA@CG?D??IBFJCFGCIBFFA@@H?DAIAJ??GJBJEEGMAJ?DBBC?IGCMDHGCETRDGIEF@CID@NMEC?@SDNECEH@JHLGMIH?DCOUBABH?O?JHJHIEADOTHIKJCJMLA@GI?FCEAH@DEAGDDHCLSEVNCBK@BNC@@SFHD~@YEICFECFCRDRC?CD@n@?NECGHDLACCP?EG^BAENFE@DBK?FHRABD@AVLN?BCQGP?IQSEY@REOED?f@HPLH?EDRFHFOB?BNJj@NBFb@J@DVH@CZFDCJHD?BA@BFABD?E_@OIAGBI?BCCE[KC@GIOC@KGADCMMZHDEGAL?BJLIB@HERFL@IIF?CIJMIGNFADXB\\MKGGDGCEBECHAE?\\?CCFCDBJKSOG?GMUBSIO?KC@KHAKGP?PFHEADJCX@TANKMAd@Ga@GO?BCYEQ?FFE@u@APCHIOF[@BC\\ACEb@AJIt@OKIm@Ag@YB@g@GCDCIc@A[IQDFDOESDe@?GDs@?}AH[A}CZJG]KIBDBeAOW?~@NFJYMMAADQIWE?BWIDEq@VQOENO?IGQ?aBPk@?SHTD?Du@@m@Ei@LHBWLFKI@NQm@Or@HFCGEi@Ea@NS?WFcA?IABEUHEER?FIO??AOBK?DDMCFLSHR?KFBEK?AGBMi@KHGLBEIQAt@GFIKGH?@GGEI@DEMEKAEB fr@kf@RNL?BCII[A tz@so@o@@FBp@?IE v|@_q@@DVEGAQ@ bw@io@V?BES?GD ly@{m@@DP@h@Ia@I[J rcAep@EFjA?o@GU? |hAgn@T?c@ILH x`Aql@^K[EQBLL n}@em@OBi@AXNO?IFKA@PRBLEAHR?ZOh@IIGQFWCFEM?`@EIAIBHGS??A `t@yg@GCo@PCJUAIDLDZCPGh@RFKZ@QIC[IGMJ hn@ui@KBDL\\BFIKKS? tp@am@m@BUJhA@RQY? `|@yn@GTLFl@?FG]EfA@MEU@NMe@JGCXGSAQ@CCSB r_Aqp@OFQCa@FSLRBTGhAC@CY@CCNELBHIg@? lx@uq@{@PGCO?GNa@?KDr@JFENNVGIFv@AHCQ?ZAPGy@GjA@JCYC\\?PGk@@ECh@AIGg@@^Ck@EPCm@B |y@ao@U@DFk@EOBP?i@Bh@@i@FDBM@ECs@Di@Ga@?q@FLFS@P??D^@^G?DP@nA?@ETBXCL@\\a@j@@^GUG]B b{@ap@Y@?Dh@DXSi@D `dAyo@Q?XDO@JD`@?PGw@E fgAko@LDGFXFNAAGVLHCDFPE^DHCkAWm@?ECQ@ tbAqn@[FCEU@FNTB`@ChALVAJC_AKr@BCEH?HDV@d@Eq@Gh@@k@E`@AIC[?RAOCm@D_@Lg@?VQ]GIL fy@km@w@F`@Rh@?MDHHV?Fa@Q?DEc@C z{@oj@i@NXDv@G@CSC?EI@BEOB pfAkl@a@G]DFF]GHEM?WFSRIEPYCA]@UFQ`@QHq@HCD@@VAFBNAEHQEGDTFj@AACTAJCLFh@DfABJMv@CLMs@C{@?j@GjA@LG{@Ir@@CEXAQOeAOIDFH xiAim@k@Ai@LhAPTFFLp@FPKb@Eg@c@PI_ACc@F hp@eb@DF?EDDD@EEHBIK?DCGGD l|@em@T?a@CJB z~@on@TBEAZCa@CID ~_A{n@SBZ@BEK? bfAso@VCMAID ``A{m@NAOE?F ta@e_@HBCDRZKI?BMAJFCABBQ?BFQGABO?JHI@FDUCPJE?DBCBOIDJGEADFNH@?IJBEIDIDH?ANJH?@AUMJ?BBH?CEPBp@??ESKPAGAA@EIG@BGGA@CQYSKI@ {H{i@IECDHB`@BUGKMBL `[ir@n@IQA]B?F ~I{p@\\AUCGD fJcn@KF\\A?CQA vQgs@sADzBDiCCKDw@BZFfCB_B@OD{@Gb@XeAOi@B[Ge@?w@DjBPEDx@?NDWNh@HJROC[B?@V?CBi@@AFD@d@Ah@BUF_@BGPRATDJAI@MAAHQGMLb@BPA?GDHe@DBD`@Bd@IHBNEMFXBVAOBT@eAEi@HDNb@GHIh@De@CDJIAs@LHDABKEERP??GDHJAXMp@GY@ADRB`@?EDRDq@ANHe@G_AF^DC@J?j@PrAFDBXEAFRFZVJBLCEDj@HIMPAG@DFFAEDf@@IDZDQHJDNASBAFPJNAKBDDR?M@ALHBE@LTPAMBADP@ABHACGFDNCKIJDJCAKRFX?GCJ?PK@EKCN@?CLEIIJBTWWCZ?SIMD@EPIEFHB@CJJJU[I\\DJABGk@Qn@LCGSEXA@GYGe@DFEX?ZDIM_@@GEj@@GEe@??IOAN?OOf@Aj@Ka@Ai@FTKO?f@CAEUC^@DODPN@NCOONB?EQGRAGENE@IR?QGl@QAE~AMh@D^ACB\\AVE[E^??EPBJE}@Ea@@AEHAr@BTCGAV?\\GWGsBK_@Qr@?BEq@K]@?E_@@SOkAHt@K_BGQLKKi@F[?ZIQAiBLGMXCsAA|AA@C_ACa@BQCk@DHGSAyCA noBvs@uMN@GhDGYADGhAA~BSsBFw@?WDYCiABwBQXMMCz@GqDGp@Iq@InAOn@A^Ec@GdACFQcAAeBL]EFGy@F?O^En@?[Ey@DREGCiAG[BDC]E}@?WIgBB_ACmB?w@EeA@KKUBJPo@C@IKASDVL_B@eAC[?MDo@Cd@EGGV?\\QmA?nAEBKM@?BsA?c@DgAAe@@i@KK@BF_@BSCODw@FQCAIQB@I_@Je@?@DcDMUEQMd@u@Y?GCFEMYNA?GICIF?KMAIKO?@EOC?IM@?C]EMIeAQKFHARDLFCDVAh@PEDHDIBWCFFFCFDPCAHLGH??JPA@HL@@LO?LBI@BBUBCESANDa@ZFDQ@HFM?EDRHOACBXB_@@JHYF@DN?TCWJRDO@NBSABDVABJNELDMBT@QBfCVjCA]Nw@Dd@HrBGR?sAJHDn@@dAOCJu@POCmA@FH|@@aA@YNi@?m@EeBP_A@~@@]Bf@@WFwACj@DYPe@@iASeBIwAABJ]A{B]_@Be@GsBIuBCLCpBCJIfA?f@E?Ei@UgBS{AKwBGHC[Oa@?UI^?BIOE[?@GU@a@GIKXGGAUDIMUDKHQC@Me@ABJqA@QAKFo@MsBKO@KEs@J[MMBg@?KCED[@QEGLa@AKIYHSGOHa@@yBS?UQCM?FFO?OJo@?UHY[w@McAICEO@ADM?CDOOLCMA[DDO_@Gc@A_@@a@H?BPAGDLDG@[Ea@HWAk@BSA{AFYAGLFLLBCHPAPHe@@t@t@OBUOWAa@OIO]Sm@?IEa@GWQuAKWIW@m@Ga@?o@Eg@BMCM@w@AU@]CIGYAgCRUGEGk@Eq@RDBXB?Bu@Gg@Ba@CXFaBOO@UEO@OJ]?UOaACQFUGWDMAkBLSAQBJNg@EUNkA?GFg@?KI_@LuAHo@\\BKMAKDUA_ADs@NCCIHPBCHb@C[DDFl@?LCWHb@BJDHIKV`@?DCRN\\@YBKDFVg@PFDK@OEa@Lp@Af@DPGEHT@PHKFf@Fg@?@P}@Nl@FcAAmALHDy@?sDR?nB~_F?";
  var DEFAULTS = {
    places: [],
    lineWidth: 0.9,
    spin: 3,                // degrees per second; stops while the mouse is over the globe, 0 to turn off
    tilt: 18,               // latitude the globe settles back to
    start: null             // [lat, lon] to face first
  };
  var D = Math.PI / 180;

  function decode(s) {
    var i = 0, x = 0, y = 0, out = [];
    function num() {
      var b, shift = 0, v = 0;
      do { b = s.charCodeAt(i++) - 63; v |= (b & 31) << shift; shift += 5; } while (b >= 32);
      return v & 1 ? ~(v >> 1) : v >> 1;
    }
    while (i < s.length) { x += num(); y += num(); out.push(x / 10, y / 10); }
    return out;
  }
  function vec(lat, lon) {
    var c = Math.cos(lat * D);
    return [c * Math.cos(lon * D), c * Math.sin(lon * D), Math.sin(lat * D)];
  }

  var world = null;
  function build() {
    if (world) return world;
    var rings = LAND.split(" ").map(function (s) {
      var p = decode(s), b = [999, 999, -999, -999], v = new Float32Array(p.length / 2 * 3), cut = [];
      for (var i = 0, k = 0; i < p.length; i += 2, k += 3) {
        var x = p[i], y = p[i + 1], q = vec(y, x);
        v[k] = q[0]; v[k + 1] = q[1]; v[k + 2] = q[2];
        b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y);
        // Skip the helper lines that close Antarctica at the south pole.
        cut.push(i > 0 && (y < -89.8 || p[i - 1] < -89.8));
      }
      return { p: p, v: v, b: b, cut: cut };
    });
    function onLand(lat, lon) {
      var inside = false;
      for (var r = 0; r < rings.length; r++) {
        var b = rings[r].b, p = rings[r].p;
        if (lat < b[1] || lat > b[3]) continue;
        // Outlines may run past 180 degrees, so test the matching longitude.
        for (var lap = -360; lap <= 360; lap += 360) if (lon + lap >= b[0] && lon + lap < b[2]) for (var i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
          if ((p[i + 1] > lat) !== (p[j + 1] > lat) &&
              lon + lap < (p[j] - p[i]) * (lat - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) inside = !inside;
        }
      }
      return inside;
    }
    var nodes = [], N = 9000, g = 180 * (3 - Math.sqrt(5));
    for (var n = 0; n < N; n++) {
      var lat = Math.asin(1 - 2 * (n + 0.5) / N) / D, lon = ((n * g) % 360) - 180;
      if (onLand(lat, lon)) nodes.push({ lat: lat, lon: lon, v: vec(lat, lon) });
    }
    return (world = { rings: rings, nodes: nodes });
  }

  function mount(target, options) {
    var host = typeof target === "string" ? document.querySelector(target) : target;
    if (!host) throw new Error("NodeGlobe: no element matches " + target);
    var o = {}, k;
    for (k in DEFAULTS) o[k] = options && options[k] !== undefined ? options[k] : DEFAULTS[k];
    var w = build(), still = matchMedia("(prefers-reduced-motion: reduce)");

    // Read again whenever the theme changes.
    function readColors() {
      var css = getComputedStyle(host);
      ["line", "node", "highlight", "edge", "glow", "rim"].forEach(function (name) {
        o[name] = css.getPropertyValue("--globe-" + name).trim();
      });
    }
    readColors();

    var root = host.shadowRoot || host.attachShadow({ mode: "open" });
    root.innerHTML =
      '<style>' +
      ':host{display:block;position:relative}' +
      '.box{position:relative;width:100%;aspect-ratio:1}' +
      'canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none}' +
      'canvas.drag{cursor:grabbing}canvas.hit{cursor:pointer}' +
      '.tip{position:absolute;left:0;top:0;box-sizing:border-box;width:max-content;max-width:min(340px,90%);padding:14px 20px 14px 16px;background:var(--globe-tip);color:var(--label);border:1px solid var(--globe-tip-line);font:400 12.5px/1.5 var(--mono);letter-spacing:.1em;text-transform:uppercase;text-align:left;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .14s}' +
      '.tip.on{opacity:1;visibility:visible}' +
      '.tip em{font-style:normal}.tip b{display:flex;align-items:center;gap:12px;font-weight:400;color:var(--accent)}.tip b::before{content:"";flex:none;width:8px;height:8px;background:currentColor}' +
      '.tip i{font-style:normal;color:var(--label);white-space:nowrap}.tip i:empty,.tip span:empty{display:none}' +
      '.tip span{display:block;white-space:pre-line;overflow-wrap:anywhere}.tip b+span{margin-top:8px}' +
      'ul{position:absolute;width:1px;height:1px;margin:0;padding:0;overflow:hidden;clip-path:inset(50%);list-style:none}' +
      '@media (max-width:400px){.tip{max-width:100%;padding:12px 14px;font-size:11.5px}}' +
      '@media (prefers-reduced-motion:reduce){.tip{transition:none}}' +
      '</style><div class="box"><canvas aria-hidden="true"></canvas><div class="tip" aria-hidden="true"><b><em></em><i></i></b><span></span></div><ul></ul></div>';
    var box = root.querySelector(".box"), cv = root.querySelector("canvas"), cx = cv.getContext("2d");
    var tip = root.querySelector(".tip"), list = root.querySelector("ul");

    var places = [], lattice = w.nodes, S = 0, R = 0, dpr = 1;
    var lon0 = -30, lat0 = o.tilt, vx = 0, vy = 0, fly = null;
    var hover = null, focus = null, inside = false, mouse = null, drag = null, last = 0, visible = true, raf = 0;

    function setPlaces(next) {
      places = (next || []).map(function (p) { return { src: p, lat: +p.lat, lon: +p.lon, v: vec(+p.lat, +p.lon), grow: 0 }; });
      // A highlighted place takes the spot of any ordinary node right under it.
      var near = Math.cos(1.25 * D);
      lattice = w.nodes.filter(function (n) {
        return !places.some(function (p) { return n.v[0] * p.v[0] + n.v[1] * p.v[1] + n.v[2] * p.v[2] > near; });
      });
      hover = focus = null;
      list.textContent = "";
      places.forEach(function (p) {
        var li = document.createElement("li"), b = document.createElement("button");
        b.type = "button";
        b.textContent = [p.src.title, p.src.text].filter(Boolean).join(": ") || "Highlighted place";
        b.onfocus = function () { focus = p; flyTo(p.lat, p.lon); };
        b.onblur = function () { focus = null; };
        li.appendChild(b); list.appendChild(li);
      });
      wake();
    }
    function flyTo(lat, lon) {
      var d = ((lon - lon0 + 540) % 360 + 360) % 360 - 180, to = Math.max(-60, Math.min(60, lat * 0.8));
      vx = vy = 0;
      if (still.matches) { lon0 += d; lat0 = to; fly = null; }
      else fly = { a: lon0, b: lat0, da: d, db: to - lat0, t: 0 };
      wake();
    }

    var m = {};
    function aim() { m.cl = Math.cos(lon0 * D); m.sl = Math.sin(lon0 * D); m.cp = Math.cos(lat0 * D); m.sp = Math.sin(lat0 * D); }
    function project(a, b, c, out) {
      var u = a * m.cl + b * m.sl;
      out[0] = S / 2 + R * (b * m.cl - a * m.sl);
      out[1] = S / 2 - R * (m.cp * c - m.sp * u);
      out[2] = m.sp * c + m.cp * u;
      return out;
    }

    function draw() {
      aim();
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, S, S);
      cx.strokeStyle = o.line; cx.fillStyle = o.node; cx.lineJoin = "round";
      var q = [0, 0, 0], i, j;

      // A faint light just inside the rim.
      var rim = cx.createRadialGradient(S / 2, S / 2, R * 0.72, S / 2, S / 2, R);
      rim.addColorStop(0, "transparent"); rim.addColorStop(1, o.rim);
      cx.globalAlpha = 0.2; cx.fillStyle = rim; cx.beginPath(); cx.arc(S / 2, S / 2, R, 0, 7); cx.fill();
      cx.fillStyle = o.node;

      // Outlines: the far side is drawn faintly so the globe reads as see-through.
      var front = new Path2D(), back = new Path2D();
      for (i = 0; i < w.rings.length; i++) {
        var v = w.rings[i].v, cut = w.rings[i].cut, pen = 0;
        for (j = 0; j < v.length; j += 3) {
          project(v[j], v[j + 1], v[j + 2], q);
          var side = q[2] >= 0 ? 1 : 2, path = side === 1 ? front : back;
          if (pen !== side || cut[j / 3]) path.moveTo(q[0], q[1]); else path.lineTo(q[0], q[1]);
          pen = side;
        }
      }
      cx.lineWidth = o.lineWidth * 0.8; cx.globalAlpha = 0.16; cx.stroke(back);
      cx.lineWidth = o.lineWidth; cx.globalAlpha = 0.95; cx.stroke(front);
      cx.beginPath(); cx.arc(S / 2, S / 2, R, 0, 7); cx.stroke();

      // Nodes, grouped by how directly they face the viewer.
      var groups = [new Path2D(), new Path2D(), new Path2D(), new Path2D()], size = Math.max(0.8, R / 235);
      for (i = 0; i < lattice.length; i++) {
        var n = lattice[i].v; project(n[0], n[1], n[2], q);
        if (q[2] <= 0.03) continue;
        var g = Math.min(3, q[2] * 4 | 0), r = size * (0.55 + 0.45 * q[2]);
        groups[g].moveTo(q[0] + r, q[1]); groups[g].arc(q[0], q[1], r, 0, 7);
      }
      for (i = 0; i < 4; i++) { cx.globalAlpha = 0.35 + i * 0.17; cx.fill(groups[i]); }

      // Highlighted places: a small square, like the one on the card, with a soft glow.
      var base = Math.max(3.4, R / 68);
      for (i = 0; i < places.length; i++) {
        var p = places[i]; project(p.v[0], p.v[1], p.v[2], q);
        p.x = q[0]; p.y = q[1]; p.z = q[2];
        if (q[2] <= 0) continue;
        var on = p === hover || p === focus;
        p.grow += ((on ? 1 : 0) - p.grow) * (still.matches ? 1 : 0.25);
        r = base * (0.7 + 0.3 * q[2]) * (1 + 0.45 * p.grow);
        cx.globalAlpha = Math.min(1, q[2] * 6);
        cx.save(); cx.shadowColor = o.glow; cx.shadowBlur = (10 + 14 * p.grow) * dpr;
        cx.fillStyle = o.edge; cx.fillRect(q[0] - r - 1.5, q[1] - r - 1.5, 2 * r + 3, 2 * r + 3); cx.restore();
        cx.fillStyle = o.highlight; cx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r);
        if (p === focus) { cx.lineWidth = 1.4; cx.strokeRect(q[0] - r - 6, q[1] - r - 6, 2 * r + 12, 2 * r + 12); }
      }
      cx.globalAlpha = 1;
      placeTip(base);
    }

    var tb = tip.querySelector("em"), tc = tip.querySelector("i"), ts = tip.querySelector("span");
    function degrees(v, pos, neg) { return Math.abs(v).toFixed(2) + "\u00b0" + (v < 0 ? neg : pos); }
    function placeTip(base) {
      var p = hover || focus, title = "", text = "", at = "", x, y;
      if (p && p.z > 0) { title = p.src.title || ""; text = p.src.text || ""; at = degrees(p.lat, "N", "S") + " " + degrees(p.lon, "E", "W"); x = p.x; y = p.y; }
      if (!title && !text) { tip.classList.remove("on"); return; }
      if (tb.textContent !== title) tb.textContent = title;
      if (tc.textContent !== at) tc.textContent = at;
      if (ts.textContent !== text) ts.textContent = text;
      tip.classList.add("on");
      var tw = tip.offsetWidth, th = tip.offsetHeight, gap = base * 1.5 + 9;
      var left = Math.max(0, Math.min(S - tw, x - tw / 2)), top = y - th - gap;
      if (top < 0) top = y + gap;
      tip.style.transform = "translate(" + Math.round(left) + "px," + Math.round(top) + "px)";
    }

    function frame(now) {
      raf = 0;
      var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
      if (fly) {
        fly.t = Math.min(1, fly.t + dt / 0.9);
        var e = 1 - Math.pow(1 - fly.t, 3);
        lon0 = fly.a + fly.da * e; lat0 = fly.b + fly.db * e;
        if (fly.t === 1) fly = null;
      } else if (!drag) {
        var idle = !inside && !focus && !hover && !still.matches, soft = Math.min(1, dt * (inside ? 14 : 3));
        vx += ((idle ? -o.spin : 0) - vx) * soft; vy -= vy * soft;
        lon0 += vx * dt;
        lat0 += vy * dt + (idle ? (o.tilt - lat0) * Math.min(1, dt * 0.5) : 0);
        lat0 = Math.max(-80, Math.min(80, lat0));
        if (inside && mouse) look(mouse, 14);
      }
      draw();
      if (visible && !document.hidden) wake();
    }
    function wake() { if (!raf && S) raf = requestAnimationFrame(frame); }

    function resize() {
      var s = box.clientWidth; if (!s) return;
      S = s; R = s / 2 - 12; dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = cv.height = Math.round(s * dpr);
      draw(); wake();
    }

    function at(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function nearest(items, pt, reach) {
      var best = null, q = [0, 0, 0]; aim();
      for (var i = 0; i < items.length; i++) {
        var v = items[i].v; project(v[0], v[1], v[2], q);
        if (q[2] < 0.05) continue;
        var d = Math.hypot(q[0] - pt[0], q[1] - pt[1]);
        if (d < reach) { reach = d; best = items[i]; }
      }
      return best;
    }
    function look(pt, reach) {
      hover = nearest(places, pt, reach);
      cv.classList.toggle("hit", !!hover);
    }
    cv.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: e.timeStamp, moved: false };
      fly = null; vx = vy = 0; cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", function (e) {
      if (!drag) {
        if (e.pointerType === "touch") return;
        var pt = at(e);
        inside = Math.hypot(pt[0] - S / 2, pt[1] - S / 2) < R + 8;
        mouse = inside ? pt : null;
        look(pt, 14);
        return wake();
      }
      if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5) return;
      if (!drag.moved) { drag.moved = true; hover = null; cv.classList.add("drag"); }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(8, e.timeStamp - drag.t) / 1000, s = 57 / R;
      lon0 -= dx * s; lat0 = Math.max(-80, Math.min(80, lat0 + dy * s));
      vx = vx * 0.6 - dx * s / dt * 0.4; vy = vy * 0.6 + dy * s / dt * 0.4;
      drag.x = e.clientX; drag.y = e.clientY; drag.t = e.timeStamp;
    });
    cv.addEventListener("pointerup", function (e) {
      var d = drag; drag = null; cv.classList.remove("drag");
      if (!d) return;
      mouse = e.pointerType === "touch" ? null : at(e);
      if (d.moved) { if (e.timeStamp - d.t > 80 || still.matches) vx = vy = 0; return; }
      look(at(e), e.pointerType === "touch" ? 24 : 14);
      wake();
    });
    cv.addEventListener("pointercancel", function () { drag = null; vx = vy = 0; cv.classList.remove("drag"); });
    cv.addEventListener("pointerleave", function (e) { if (e.pointerType === "touch") return; inside = false; mouse = null; if (!drag) hover = null; });
    document.addEventListener("pointerdown", function (e) { if (e.composedPath().indexOf(cv) < 0) hover = null; });
    document.addEventListener("visibilitychange", wake);
    function retheme() { readColors(); if (S) draw(); }
    new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", retheme);

    if (o.start) { lat0 = o.start[0]; lon0 = o.start[1]; }
    setPlaces(o.places);
    new ResizeObserver(resize).observe(box);
    new IntersectionObserver(function (en) { visible = en[en.length - 1].isIntersecting; if (visible) wake(); }).observe(box);
    resize();
    return { setPlaces: setPlaces, flyTo: flyTo };
  }
  window.NodeGlobe = { mount: mount };
})();
