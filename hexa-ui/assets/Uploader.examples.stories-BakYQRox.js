import{T as Ye}from"./Palette-CRYV-Xaz.js";import{S as l}from"./Warnings-Ba15p0f_.js";import{r as p}from"./StoryComponents-CCf-MyEL.js";import{B as Re}from"./Button-5gj0zGCY.js";import{F as Ie}from"./Field-BO-VwKc3.js";import{c as _,R as e,a as A,P as m,T as Ke}from"./iframe-CQjx8IA3.js";import{S as $e}from"./Sidebar-DdPzy85h.js";import{U as u}from"./Uploader-3nnTX5N0.js";import{u as Oe}from"./Uploader.stories-Cf98oWnB.js";import"./Tag-DYsScH5h.js";import"./TextReducer-B_Ah0P-K.js";import"./overflowWatcher-C4RSwsGu.js";import"./index-DTDcXzLg.js";import"./omit-DXgDXInf.js";import"./index-Da6aHEGu.js";import"./_baseGetTag-Vd11opVv.js";import"./isArray-B8-3EjKQ.js";import"./colors-DQ3Fg32p.js";import"./type-Bla-MjNb.js";import"./wave-UOV-EV4B.js";import"./Group-CevPxXkk.js";import"./FormLabel-CbIm2vg-.js";import"./preload-helper-Dp1pzeXC.js";import"./StatusInfoOutline-DkNhB2U3.js";import"./Divider-CdAcoZC7.js";import"./Dropdown-yU4zyNKg.js";import"./isObject--vsEa_js.js";import"./KeyCode-c5NdJp32.js";import"./isEqual-Dep5ODJr.js";import"./useMergedState-CgUORPOz.js";import"./focus-CYXBXHBm.js";import"./Loader-BAKI06gn.js";import"./index-Big1WK8N.js";import"./Toggle-Eb-x8KJq.js";import"./AdditionalContent-D8mdGYKB.js";import"./HelpMessage-BDMgYykP.js";import"./StatusWarningOutline-DZBsQffr.js";import"./StatusOkOutline-BY97zK-_.js";import"./ArrowRight-BEnXFxcs.js";import"./v4-BoP187Zn.js";import"./button-BAxTNN6U.js";import"./Markdown-ClKFB-bt.js";import"./_baseAssignValue-FHd3r43K.js";import"./_getNative-DasEbu43.js";import"./shouldForwardProp-Cdy-RLhZ.js";import"./Help-BgvF5da2.js";import"./Portal-D8wmne6B.js";import"./useForceUpdate-gx4m1znX.js";import"./TextWithTruncation-DoBMvCPi.js";import"./regeneratorRuntime-Db7uVqx7.js";import"./pickAttrs-DnAQBe_Y.js";import"./Upload-Ckjoahe-.js";import"./Delete-_oNZk2wV.js";import"./Download2-BbwIP89T.js";import"./Menu2-DsXgVnfs.js";import"./Reload-CnoWTY4W.js";import"./FileItem-BSYc7jJH.js";import"./useTranslation-Dw53Ppw7.js";import"./DocRulesBlock-BRDLeytq.js";import"./Cross-BLEZBjld.js";import"./propPresentation-ECMQlxR4.js";import"./meta-DPA9fCsy.js";const d=1024,S=1024*d,k={error:"Upload failed. Try again",name:"malware-sample.zip",size:4*S,status:"error",uid:"file-error"},We={name:"events.csv",percent:45,size:12*S,status:"uploading",uid:"file-uploading"},je={name:"notes.txt",size:18*d,uid:"file-selected"},f={name:"policy.xml",size:96*d,status:"done",uid:"file-done"},M={name:"screenshot.png",size:860*d,status:"success",uid:"file-success"},Ne=[k,We,je,f,M],Xe={name:"quarterly-consolidated-endpoint-protection-policy-report-for-central-northwestern-and-volga-federal-district-branches-with-exceptions-register-and-attachments.pdf",size:2*S,status:"done",uid:"file-long-name"},Ze={name:"backup.tar",size:48*S,status:"done",uid:"file-downloadable",url:"https://example.com/backup.tar"},qe=Array.from({length:10},(t,n)=>({name:`attachment-${String(n+1).padStart(2,"0")}.pdf`,size:(n+1)*120*d,status:"done",uid:`overflow-${n+1}`})),Ge=[{name:"large-dump.bin",size:500*S,status:"done",uid:"file-oversized"},f],Je={name:"empty.dat",size:0,status:"done",uid:"file-zero-size"},Qe={error:"The server rejected the file because the digital signature does not match the expected certificate chain",name:"import-failed.json",size:32*d,status:"error",uid:"file-long-error"},Ve={name:"scan-results.log",size:640*d,status:"uploading",uid:"file-uploading-no-percent"},He=[f],et=[Xe,f],tt=[We,Ve],nt=[Ze,M],at=[f,M,k],rt=[Qe],ot=[Je],it=[Ve],lt=[f,k],En={title:"Hexa UI Components/Uploader/Stories",component:u,tags:["!autodocs","!manifest"],...Oe};function a({fileList:t,onChange:n,...r}){const[s,o]=e.useState(t);return e.useEffect(()=>{o(t)},[t]),e.createElement(u,{...r,fileList:s,onChange:i=>{o(i.fileList),n==null||n(i)}})}const g={render:t=>p(["small","medium"].map(n=>({label:n,content:e.createElement(u,{...t,size:n})}))),argTypes:{size:{control:!1}}},h={...g,args:{disabled:!0}},E={render:t=>e.createElement(u,{...t}),args:{description:"1 file, size up to 100KB",maxCount:1,maxTotalSize:100*1024}},F={render:t=>{const n=e.useRef(),[r,s]=e.useState([]);return e.createElement("div",{style:{width:"100%"}},e.createElement(A,{closable:!1,mode:"info"},e.createElement(m,null,"You can disable the automatic upload by setting ",e.createElement(l,null,"manual")," prop and start the upload of the selected files manually, e.g. by click on your own button."),e.createElement(m,null,"Вы можете отключить автоматическую загрузку, установив параметр ",e.createElement(l,null,"manual"),", и начать загрузку выбранных файлов вручную, например, нажав на свою кнопку.")),e.createElement(u,{...t,ref:n,onChange:o=>{var i;s(o.fileList),(i=t.onChange)==null||i.call(t,o)},style:{marginTop:16}}),e.createElement(Re,{loading:r.some(o=>o.status==="uploading"),onClick:()=>n.current.upload(),style:{marginTop:16}},"Upload"))},args:{description:"The files will be uploaded to the server after clicking on the Upload button",manual:!0}};function st({children:t,style:n,...r}){return e.createElement("div",{...r,style:{border:"1px solid grey",height:520,padding:20,position:"relative",...n}},e.createElement(Ke,{style:{background:"white",padding:"0 5px",position:"absolute",left:0,top:0,transform:"translate(10px, -50%"}},"Container"),t)}const C={render:({fileList:t,...n})=>{const[r,s]=e.useState(t);return e.createElement("div",{style:{width:"100%"}},e.createElement(A,{closable:!1,mode:"info"},e.createElement(m,null,"You can gain full control over the file list if needed. Enable ",e.createElement(l,null,"manual"),"and pass the necessary data to ",e.createElement(l,null,"fileList")," prop. You may want it if you need",e.createElement("ul",{style:{marginBottom:0}},e.createElement("li",null,"to display data previously got from backend;"),e.createElement("li",null,"a custom handler to upload the selected files."))),e.createElement(m,null,"Вы можете самостоятельно управлять списком файлов, если необходимо. Включите ",e.createElement(l,null,"manual"),"и передайте необходимые данные в проп ",e.createElement(l,null,"fileList"),". Это может понадобится, если вам",e.createElement("ul",{style:{marginBottom:0}},e.createElement("li",null,"нужно отобразить данные ранее полученные от бэкенда;"),e.createElement("li",null,"нужен кастомный обработчик для загрузки файлов.")))),e.createElement(u,{...n,fileList:r,onChange:o=>{var i;s(o.fileList),(i=n.onChange)==null||i.call(n,o)},style:{marginTop:16}}))},args:{fileList:[{uid:"xxx_1",name:"file_name_1.png",size:500*1024*1024,status:"success"},{uid:"xxx_2",name:"file_name_2.png",percent:45,size:150*1024,status:"uploading"}],manual:!0,maxFileSize:320*1024}},y={render:()=>{const[t,n]=e.useState([]),[r,s]=e.useState(void 0);function o(){t.length===0?s("Upload a file to conitniue"):s("Something went wrong. Try again")}return e.createElement($e,{footerLeft:e.createElement(e.Fragment,null,e.createElement(Re,{onClick:o},"Import")),size:"small",title:"Import a policy",visible:!0},e.createElement(Ie,{control:e.createElement(u,{description:"Select a file to import a policy",fileList:t,manual:!0,maxCount:1,onChange:i=>{s(void 0),n(i.fileList)},validationStatus:r?"error":void 0}),message:r}))}},x={render:t=>e.createElement("div",{style:{width:"100%"}},e.createElement(A,{closable:!1,mode:"info"},e.createElement(m,null,"You can extend the height of ",e.createElement(l,null,"Uploader")," to the height of the container by setting ",e.createElement(l,null,"fullHeight")," prop."),e.createElement(m,null,"Вы можете увеличить высоту ",e.createElement(l,null,"Uploader")," до высоты контейнера, установив параметр ",e.createElement(l,null,"fullHeight"),".")),e.createElement(st,{style:{marginTop:16}},e.createElement(u,{...t}))),args:{fullHeight:!0}},z={render:t=>e.createElement(a,{...t}),args:{description:"PDF, XML, CSV and ZIP",fileList:Ne,manual:!0,maxCount:8,maxTotalSize:320*1024}},c={render:t=>p(["small","medium"].map(n=>({label:n,content:e.createElement(a,{...t,size:n})}))),argTypes:{size:{control:!1}},args:{description:"Up to 8 files",fileList:Ne,manual:!0,maxCount:8,maxTotalSize:320*1024}},b={...c,args:{...c.args,disabled:!0}},L={render:t=>e.createElement(a,{...t}),args:{description:"1 file, size up to 100KB",fileList:He,manual:!0,maxCount:1,maxTotalSize:100*1024}},T={render:t=>p([!0,!1].map(n=>({label:`truncateFileName = ${n}`,content:e.createElement("div",{style:{maxWidth:480,width:"100%"}},e.createElement(a,{...t,truncateFileName:n}))}))),argTypes:{truncateFileName:{control:!1}},args:{description:"Long file names",fileList:et,manual:!0}},v={render:t=>p([!0,!1].map(n=>({label:`showProgress = ${n}`,content:e.createElement(a,{...t,showProgress:n})}))),argTypes:{showProgress:{control:!1}},args:{description:"Upload in progress",fileList:tt,manual:!0}},w={render:t=>e.createElement(a,{...t,onDownload:n=>{var r;(r=t.onDownload)==null||r.call(t,n)},onDownloadAll:()=>{var n;(n=t.onDownloadAll)==null||n.call(t)}}),args:{description:"Files available for download",fileList:nt,manual:!0,maxCount:4}},D={render:t=>e.createElement(a,{...t}),args:{description:"The file list is limited to 287px and scrolls",fileList:qe,manual:!0,maxCount:12,maxTotalSize:320*1024}},U={render:t=>p(["small","medium"].map(n=>({label:n,content:e.createElement(a,{...t,size:n})}))),argTypes:{size:{control:!1}},args:{description:"Maximum number of files reached",fileList:at,manual:!0,maxCount:3}},B={render:t=>p([{label:"oversized files",content:e.createElement(a,{...t,description:"Each file up to 100 KB",fileList:Ge,maxCount:void 0,maxFileSize:100,maxTotalSize:void 0})},{label:"long error",content:e.createElement(a,{...t,description:"Retry or remove the file",fileList:rt,maxCount:void 0,maxTotalSize:void 0})},{label:"zero size",content:e.createElement(a,{...t,description:"Empty file",fileList:ot,maxCount:void 0,maxTotalSize:void 0})},{label:"uploading without percent",content:e.createElement(a,{...t,description:"Progress is hidden when percent is empty",fileList:it,maxCount:void 0,maxTotalSize:void 0})},{label:"without description",content:e.createElement(a,{...t,description:void 0,fileList:lt,maxCount:void 0,maxTotalSize:void 0})},{label:"validationStatus with files",content:e.createElement(a,{...t,description:"Select a file to continue",fileList:He,maxCount:void 0,maxTotalSize:void 0,validationStatus:"error"})}])},P={args:{source:{upload:_.upload,upload_header:_.upload_header,upload_file:_.upload_file}},render:t=>e.createElement(Ye,{...t})},Fn=["Size","Disabled","SingleFile","ManualUpload","ControlOverFileList","Validation","FullHeight","FileStatuses","SizeWithFiles","DisabledWithFiles","SingleFileSelected","TruncateFileName","ShowProgress","DownloadableFiles","FileListOverflow","MaxCountReached","EdgeCases","ColorTokens"];var R,W,N;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: args => renderVariants((['small', 'medium'] as const).map(size => ({
    label: size,
    content: <Uploader {...args} size={size} />
  })), true),
  argTypes: {
    size: {
      control: false
    }
  }
}`,...(N=(W=g.parameters)==null?void 0:W.docs)==null?void 0:N.source}}};var V,H,Y;h.parameters={...h.parameters,docs:{...(V=h.parameters)==null?void 0:V.docs,source:{originalSource:`{
  ...Size,
  args: {
    disabled: true
  }
}`,...(Y=(H=h.parameters)==null?void 0:H.docs)==null?void 0:Y.source}}};var I,K,$;E.parameters={...E.parameters,docs:{...(I=E.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: args => <Uploader {...args} />,
  args: {
    description: '1 file, size up to 100KB',
    maxCount: 1,
    maxTotalSize: 100 * 1024
  }
}`,...($=(K=E.parameters)==null?void 0:K.docs)==null?void 0:$.source}}};var O,j,X;F.parameters={...F.parameters,docs:{...(O=F.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: args => {
    const ref = React.useRef<any>();
    const [files, setFiles] = React.useState<UploadFile[]>([]);
    return <div style={{
      width: '100%'
    }}>
        <SectionMessage closable={false} mode="info">
          <P>
            You can disable the automatic upload by setting <StyledTag>manual</StyledTag> prop and start
            the upload of the selected files manually, e.g. by click on your own button.
          </P>
          <P>
            Вы можете отключить автоматическую загрузку, установив параметр <StyledTag>manual</StyledTag>,
            и начать загрузку выбранных файлов вручную, например, нажав на свою кнопку.
          </P>
        </SectionMessage>
        <Uploader {...args} ref={ref} onChange={info => {
        setFiles(info.fileList);
        args.onChange?.(info);
      }} style={{
        marginTop: 16
      }} />
        <Button loading={files.some(x => x.status === 'uploading')} onClick={() => ref.current.upload()} style={{
        marginTop: 16
      }}>
          Upload
        </Button>
      </div>;
  },
  args: {
    description: 'The files will be uploaded to the server after clicking on the Upload button',
    manual: true
  }
}`,...(X=(j=F.parameters)==null?void 0:j.docs)==null?void 0:X.source}}};var Z,q,G;C.parameters={...C.parameters,docs:{...(Z=C.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: ({
    fileList,
    ...args
  }) => {
    const [files, setFiles] = React.useState<UploadFile[] | undefined>(fileList);
    return <div style={{
      width: '100%'
    }}>
        <SectionMessage closable={false} mode="info">
          <P>
            You can gain full control over the file list if needed. Enable <StyledTag>manual</StyledTag>
            and pass the necessary data to <StyledTag>fileList</StyledTag> prop. You may want it if you need
            <ul style={{
            marginBottom: 0
          }}>
              <li>to display data previously got from backend;</li>
              <li>a custom handler to upload the selected files.</li>
            </ul>
          </P>
          <P>
            Вы можете самостоятельно управлять списком файлов, если необходимо. Включите <StyledTag>manual</StyledTag>
            и передайте необходимые данные в проп <StyledTag>fileList</StyledTag>. Это может понадобится,
            если вам
            <ul style={{
            marginBottom: 0
          }}>
              <li>нужно отобразить данные ранее полученные от бэкенда;</li>
              <li>нужен кастомный обработчик для загрузки файлов.</li>
            </ul>
          </P>
        </SectionMessage>

        <Uploader {...args} fileList={files} onChange={info => {
        setFiles(info.fileList);
        args.onChange?.(info);
      }} style={{
        marginTop: 16
      }} />
      </div>;
  },
  args: {
    fileList: [{
      uid: 'xxx_1',
      name: 'file_name_1.png',
      size: 500 * 1024 * 1024,
      status: 'success'
    }, {
      uid: 'xxx_2',
      name: 'file_name_2.png',
      percent: 45,
      size: 150 * 1024,
      status: 'uploading'
    }],
    manual: true,
    maxFileSize: 320 * 1024
  }
}`,...(G=(q=C.parameters)==null?void 0:q.docs)==null?void 0:G.source}}};var J,Q,ee;y.parameters={...y.parameters,docs:{...(J=y.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => {
    const [files, setFiles] = React.useState<UploadFile[]>([]);
    const [error, setError] = React.useState<string | undefined>(undefined);
    function onSubmit() {
      if (files.length === 0) {
        setError('Upload a file to conitniue');
      } else {
        setError('Something went wrong. Try again');
      }
    }
    return <Sidebar footerLeft={<>
            <Button onClick={onSubmit}>Import</Button>
          </>} size="small" title="Import a policy" visible>
        <Field control={<Uploader description="Select a file to import a policy" fileList={files} manual maxCount={1} onChange={info => {
        setError(undefined);
        setFiles(info.fileList);
      }} validationStatus={error ? 'error' : undefined} />} message={error} />
      </Sidebar>;
  }
}`,...(ee=(Q=y.parameters)==null?void 0:Q.docs)==null?void 0:ee.source}}};var te,ne,ae;x.parameters={...x.parameters,docs:{...(te=x.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: args => <div style={{
    width: '100%'
  }}>
      <SectionMessage closable={false} mode="info">
        <P>
          You can extend the height of <StyledTag>Uploader</StyledTag> to the height of the container by
          setting <StyledTag>fullHeight</StyledTag> prop.
        </P>
        <P>
          Вы можете увеличить высоту <StyledTag>Uploader</StyledTag> до высоты контейнера, установив
          параметр <StyledTag>fullHeight</StyledTag>.
        </P>
      </SectionMessage>
      <Container style={{
      marginTop: 16
    }}>
        <Uploader {...args} />
      </Container>
    </div>,
  args: {
    fullHeight: true
  }
}`,...(ae=(ne=x.parameters)==null?void 0:ne.docs)==null?void 0:ae.source}}};var re,oe,ie;z.parameters={...z.parameters,docs:{...(re=z.parameters)==null?void 0:re.docs,source:{originalSource:`{
  render: args => <ControlledUploader {...args} />,
  args: {
    description: 'PDF, XML, CSV and ZIP',
    fileList: statusFileList,
    manual: true,
    maxCount: 8,
    maxTotalSize: 320 * 1024
  }
}`,...(ie=(oe=z.parameters)==null?void 0:oe.docs)==null?void 0:ie.source}}};var le,se,ue;c.parameters={...c.parameters,docs:{...(le=c.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: args => renderVariants((['small', 'medium'] as const).map(size => ({
    label: size,
    content: <ControlledUploader {...args} size={size} />
  })), true),
  argTypes: {
    size: {
      control: false
    }
  },
  args: {
    description: 'Up to 8 files',
    fileList: statusFileList,
    manual: true,
    maxCount: 8,
    maxTotalSize: 320 * 1024
  }
}`,...(ue=(se=c.parameters)==null?void 0:se.docs)==null?void 0:ue.source}}};var de,ce,me;b.parameters={...b.parameters,docs:{...(de=b.parameters)==null?void 0:de.docs,source:{originalSource:`{
  ...SizeWithFiles,
  args: {
    ...SizeWithFiles.args,
    disabled: true
  }
}`,...(me=(ce=b.parameters)==null?void 0:ce.docs)==null?void 0:me.source}}};var pe,fe,ge;L.parameters={...L.parameters,docs:{...(pe=L.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: args => <ControlledUploader {...args} />,
  args: {
    description: '1 file, size up to 100KB',
    fileList: singleDoneFileList,
    manual: true,
    maxCount: 1,
    maxTotalSize: 100 * 1024
  }
}`,...(ge=(fe=L.parameters)==null?void 0:fe.docs)==null?void 0:ge.source}}};var Se,he,Ee;T.parameters={...T.parameters,docs:{...(Se=T.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  render: args => renderVariants([true, false].map(truncateFileName => ({
    label: \`truncateFileName = \${truncateFileName}\`,
    content: <div style={{
      maxWidth: 480,
      width: '100%'
    }}>
          <ControlledUploader {...args} truncateFileName={truncateFileName} />
        </div>
  })), true),
  argTypes: {
    truncateFileName: {
      control: false
    }
  },
  args: {
    description: 'Long file names',
    fileList: longNameFileList,
    manual: true
  }
}`,...(Ee=(he=T.parameters)==null?void 0:he.docs)==null?void 0:Ee.source}}};var Fe,Ce,ye;v.parameters={...v.parameters,docs:{...(Fe=v.parameters)==null?void 0:Fe.docs,source:{originalSource:`{
  render: args => renderVariants([true, false].map(showProgress => ({
    label: \`showProgress = \${showProgress}\`,
    content: <ControlledUploader {...args} showProgress={showProgress} />
  })), true),
  argTypes: {
    showProgress: {
      control: false
    }
  },
  args: {
    description: 'Upload in progress',
    fileList: progressFileList,
    manual: true
  }
}`,...(ye=(Ce=v.parameters)==null?void 0:Ce.docs)==null?void 0:ye.source}}};var xe,ze,be;w.parameters={...w.parameters,docs:{...(xe=w.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  render: args => <ControlledUploader {...args} onDownload={file => {
    args.onDownload?.(file);
  }} onDownloadAll={() => {
    args.onDownloadAll?.();
  }} />,
  args: {
    description: 'Files available for download',
    fileList: downloadableFileList,
    manual: true,
    maxCount: 4
  }
}`,...(be=(ze=w.parameters)==null?void 0:ze.docs)==null?void 0:be.source}}};var Le,Te,ve;D.parameters={...D.parameters,docs:{...(Le=D.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  render: args => <ControlledUploader {...args} />,
  args: {
    description: 'The file list is limited to 287px and scrolls',
    fileList: overflowFileList,
    manual: true,
    maxCount: 12,
    maxTotalSize: 320 * 1024
  }
}`,...(ve=(Te=D.parameters)==null?void 0:Te.docs)==null?void 0:ve.source}}};var we,De,Ue;U.parameters={...U.parameters,docs:{...(we=U.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: args => renderVariants((['small', 'medium'] as const).map(size => ({
    label: size,
    content: <ControlledUploader {...args} size={size} />
  })), true),
  argTypes: {
    size: {
      control: false
    }
  },
  args: {
    description: 'Maximum number of files reached',
    fileList: maxCountFileList,
    manual: true,
    maxCount: 3
  }
}`,...(Ue=(De=U.parameters)==null?void 0:De.docs)==null?void 0:Ue.source}}};var Be,Pe,_e;B.parameters={...B.parameters,docs:{...(Be=B.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  render: args => renderVariants([{
    label: 'oversized files',
    content: <ControlledUploader {...args} description="Each file up to 100 KB" fileList={oversizedFileList} maxCount={undefined} maxFileSize={100} maxTotalSize={undefined} />
  }, {
    label: 'long error',
    content: <ControlledUploader {...args} description="Retry or remove the file" fileList={longErrorFileList} maxCount={undefined} maxTotalSize={undefined} />
  }, {
    label: 'zero size',
    content: <ControlledUploader {...args} description="Empty file" fileList={zeroSizeFileList} maxCount={undefined} maxTotalSize={undefined} />
  }, {
    label: 'uploading without percent',
    content: <ControlledUploader {...args} description="Progress is hidden when percent is empty" fileList={uploadingWithoutPercentFileList} maxCount={undefined} maxTotalSize={undefined} />
  }, {
    label: 'without description',
    content: <ControlledUploader {...args} description={undefined} fileList={filesWithoutDescription} maxCount={undefined} maxTotalSize={undefined} />
  }, {
    label: 'validationStatus with files',
    content: <ControlledUploader {...args} description="Select a file to continue" fileList={singleDoneFileList} maxCount={undefined} maxTotalSize={undefined} validationStatus="error" />
  }], true)
}`,...(_e=(Pe=B.parameters)==null?void 0:Pe.docs)==null?void 0:_e.source}}};var Ae,ke,Me;P.parameters={...P.parameters,docs:{...(Ae=P.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    source: {
      upload: componentColors.upload,
      upload_header: componentColors.upload_header,
      upload_file: componentColors.upload_file
    }
  },
  render: args => <ThemedPalette {...args} />
}`,...(Me=(ke=P.parameters)==null?void 0:ke.docs)==null?void 0:Me.source}}};export{P as ColorTokens,C as ControlOverFileList,h as Disabled,b as DisabledWithFiles,w as DownloadableFiles,B as EdgeCases,D as FileListOverflow,z as FileStatuses,x as FullHeight,F as ManualUpload,U as MaxCountReached,v as ShowProgress,E as SingleFile,L as SingleFileSelected,g as Size,c as SizeWithFiles,T as TruncateFileName,y as Validation,Fn as __namedExportsOrder,En as default};
