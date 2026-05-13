
import Pageheader from '@/shared/layout-components/page-header/pageheader'
import Seo from '@/shared/layout-components/seo/seo'
import dynamic from 'next/dynamic'
const SunEditor = dynamic(() => import("suneditor-react"), { ssr: false });
import React, { Fragment, useState } from 'react'

const Quilleditor = () => {

    const defaultContent = `
  <h4><b class="ql-size-large">Quill Snow</b> is a free, open source <a href="https://github.com/quilljs/quill/" target="_blank">Quill Editor</a> built for the modern web. With its <a href="https://quilljs.com/docs/modules/" target="_blank">modular architecture</a> and expressive API, it is completely customizable to fit any need.</h4>
  <p><br/></p>
  <ol>
      <li class="ql-size-normal">Write text, select, and edit with multiple options.</li>
      <li class="">This is quill snow editor.</li>
      <li class="">Easy to customize and flexible.</li>
  </ol>
  <p><br/></p>
  <h4>Quill officially supports a standard toolbar theme <a href="https://github.com/quilljs/quill/" target="_blank">"Snow"</a> and a floating tooltip theme <a href="https://github.com/quilljs/quill/" target="_blank">"Bubble"</a></h4>
`;

const defaultContent1 = `
  <h4><strong className="ql-size-large">Quill Bubble</strong> is a free, open source <a href="https://github.com/quilljs/quill/" target="_blank">Quill Editor</a> built for the modern web. With its <a href="https://quilljs.com/docs/modules/" target="_blank">modular architecture</a> and expressive API, it is completely customizable to fit any need.</h4>
  <p><br/></p>
  <ol>
      <li className="ql-size-normal">Write text, select and edit with multiple options.</li>
      <li className="">This is quill bubble editor.</li>
      <li className="">Easy to customize and flexible.</li>
  </ol>
  <p><br/></p>
  <h4>Quill officially supports a standard toolbar theme <a href="https://github.com/quilljs/quill/" target="_blank">"Snow"</a> and a floating tooltip theme <a href="https://github.com/quilljs/quill/" target="_blank">"Bubble"</a></h4>
`;
    
    return (
        <Fragment>
            <Seo title={"Quill Editor"} />
            <Pageheader currentpage="Quill Editor" activepage="Form Editors" mainpage="Quill Editor" />
            <div className="grid grid-cols-12 gp-6">
                <div className="xl:col-span-12 col-span-12">
                    <div className="box">
                        <div className="box-header">
                            <div className="box-title">
                                Quill Snow Editor
                            </div>
                        </div>
                        <div className="box-body">
                            <SunEditor defaultValue={defaultContent}/>
                        </div>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-12 gp-6">
                <div className="xl:col-span-12 col-span-12">
                    <div className="box">
                        <div className="box-header">
                            <div className="box-title">
                                Quill Bubble Editor
                            </div>
                        </div>
                        <div className="box-body">
                            <SunEditor defaultValue={defaultContent1}/>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
Quilleditor.layout = "Contentlayout"

export default Quilleditor