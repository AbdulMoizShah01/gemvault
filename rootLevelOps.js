"use client";
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import getInitialStates from "./initialStates";

const RootLevelOps = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Initialize data fetch
    getInitialStates(dispatch);
  }, []);

  return null;
};

export default RootLevelOps;
