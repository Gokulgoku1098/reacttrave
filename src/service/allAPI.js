import BASEURL from './serverURL'
import commonAPI from './commanAPI'

export const getlist = async () => {
  return await commonAPI("GET", `${BASEURL}/travelList/`);
};

export const updlist = async (id, updatedData) => {
  return await commonAPI("PUT", `${BASEURL}/travelList/${id}`, updatedData);
};
