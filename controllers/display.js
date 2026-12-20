const dbfunc = require('../util/db_function');
const { server, db } = require("../config");

//
// OS Maps functions
//
exports.getOSMapItem = (req, res, next) => {
	const range = req.params.range;
	const itemId = req.params.itemId;
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/map/get?range=${range}&item_id=${itemId}`)
		.then((item) => {
			res.render('main-page/map-detail', {
				item: item,
				pageTitle: item.map_title,
				path: '/item'
			});
		})
    	.catch(err => console.log(err));
};

exports.getOSMapIndex = (req, res, next) => {
	var range = req.params.range ?? '';
	if (range === '') {
		range = 'EXPLORER';
	}

	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/maplist?range=${range}`)
		.then((rows) => {
			res.render('main-page/map-list', {
				items: rows,
				pageTitle: `OS ${range} List`,
				mapType: range,
				path: '/'
			});
		})
    	.catch(err => console.log(err));
};

//
// Pens functions
//
exports.getPenIndex = (req, res, next) => {
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/penlist`)
		.then((rows) => {
			res.render('main-page/pen-list', {
				items: rows,
				pageTitle: 'Pen Collection',
				path: '/'
			});
		})
		.catch(err => console.log(err));
};

exports.getPenItem = (req, res, next) => {
	const itemId = req.params.itemId;
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/pen/get?item_id=${itemId}`)
		.then((item) => {
			res.render('main-page/pen-detail', {
				item: item,
				pageTitle: `${item.BRAND} - ${item.MODEL_NAME}`,
				path: '/'
			});
		})
    	.catch(err => console.log(err));
};

//
// Inks functions
//
exports.getInkIndex = (req, res, next) => {
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/inklist`)
		.then((rows) => {
			res.render('main-page/ink-list', {
				items: rows,
				pageTitle: 'Ink Collection',
				path: '/'
			});
		})
    	.catch(err => console.log(err));
};

exports.getInkItem = (req, res, next) => {
	const itemId = req.params.itemId;
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/ink/get?item_id=${itemId}`)
	 	.then((item) => {
	 		res.render('main-page/ink-detail', {
	 			item: item,
	 			pageTitle: `${item.BRAND} - ${item.INK_NAME}`,
	 			path: '/'
	 		});
		})
	 	.catch(err => console.log(err));
};

//
// Scores functions
//
exports.getScoreIndex = (req, res, next) => {
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/scorelist`)
		.then((rows) => {
			res.render('main-page/score-list', {
				items: rows,
				pageTitle: 'Score Collection',
				path: '/'
			});
		})
    	.catch(err => console.log(err));
};

exports.getScoreItem = (req, res, next) => {
	const itemId = req.params.itemId;
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/score/get?item_id=${itemId}`)
	 	.then((item) => {
	 		res.render('main-page/score-detail', {
	 			item: item,
	 			pageTitle: `${item.key_value}`,
	 			path: '/'
	 		});
		})
	 	.catch(err => console.log(err));
};

//
// Polychromos functions
//
exports.getPolychromosIndex = async (req, res, next) => {

	try {
		const [filter_list, rows] = await Promise.all([
			dbfunc.getData(`http://${db.url}:${server.port}/api/collection/filterlist/get?collection=${encodeURIComponent("POLYCHROMOS PENCILS")}&dimcol=LOCATION`),
			dbfunc.getData(`http://${db.url}:${server.port}/api/collection/polychromlist`)
		]);

		res.render('main-page/polychromos-list', {
			location_list: filter_list,
			items: rows,
			pageTitle: 'Polychromos Pencils',
			path: '/'
		});
	} catch (err) {
		next(err);
	}

};

exports.getPolychromosItem = (req, res, next) => {
	const itemId = req.params.itemId;
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/polychrom/get?item_id=${itemId}`)
	 	.then((item) => {
	 		res.render('main-page/polychromos-detail', {
	 			item: item,
	 			pageTitle: `${item.COLOUR_NAME}`,
	 			path: '/'
	 		});
		})
	 	.catch(err => console.log(err));
};

//
// Helper functions
//
exports.getFilterValues = (req, res, next) => {
	const collName = req.params.collName;
	const dimName = req.params.dimName;
	dbfunc.getData(`http://${db.url}:${server.port}/api/collection/polychrom/get?item_id=${itemId}`)
	 	.then((item) => {
	 		res.render('main-page/polychromos-detail', {
	 			item: item,
	 			pageTitle: `${item.COLOUR_NAME}`,
	 			path: '/'
	 		});
		})
	 	.catch(err => console.log(err));
};
