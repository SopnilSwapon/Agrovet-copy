
import StickyHeadTable, { CustomizedTables, ExportCSV } from "@/shared/data/tables/datatabledata";
import Pageheader from "@/shared/layout-components/page-header/pageheader";
import Seo from "@/shared/layout-components/seo/seo";
import React, {  Fragment } from "react";

const DataTables   = () => {

return (
  
<Fragment>
            {/* <!-- Page Header --> */}
                <Seo title={"Data Tables"} />

                <Pageheader title="Tables" currentpage="Data Tables" activepage="Data Tables" />

            {/* <!-- Page Header Close --> */}
        
                {/* <!-- Start::row-2 --> */}
                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12">
                    <div className="box">
                        <div className="box-header">
                        <h5 className="box-title">Download DataTable</h5>
                        </div>
                        <div className="box-body space-y-3">
                        <div className="overflow-hidden">
                            <div id="reactivity-table" className="ti-custom-table ti-striped-table ti-custom-table-hover">
                             <ExportCSV/>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                {/* <!-- End::row-2 --> */}
        
                {/* <!-- Start::row-3 --> */}
                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12">
                    <div className="box">
                        <div className="box-header">
                        <h5 className="box-title">Sticky header Table</h5>
                        </div>
                        <div className="box-body space-y-3">
                        <div className="overflow-hidden">
                            <div id="" className="ti-striped-table ti-custom-table-hover">
                                <StickyHeadTable/>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                {/* <!-- End::row-3 --> */}
        
                {/* <!-- Start::row-3 --> */}
                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12">
                    <div className="box">
                        <div className="box-header">
                        <h5 className="box-title">Customization Table</h5>
                        </div>
                        <div className="box-body space-y-3">
                        <div className="overflow-hidden">
                            <div id="" className="ti-striped-table ti-custom-table-hover">
                            <CustomizedTables/>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                {/* <!-- End::row-3 --> */}
</Fragment>
);
};

export default DataTables;

DataTables.layout = "Contentlayout"
