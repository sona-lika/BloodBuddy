/**
 * Blood Group Compatibility Utility
 * Determines which blood groups can donate to which recipients
 */

const compatibilityMap = {
  'O-': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'], // Universal donor
  'O+': ['O+', 'A+', 'B+', 'AB+'],
  'A-': ['A-', 'A+', 'AB-', 'AB+'],
  'A+': ['A+', 'AB+'],
  'B-': ['B-', 'B+', 'AB-', 'AB+'],
  'B+': ['B+', 'AB+'],
  'AB-': ['AB-', 'AB+'],
  'AB+': ['AB+'] // Universal recipient
};

/**
 * Check if a donor's blood group is compatible with a recipient's blood group
 * @param {string} donorBloodGroup - Donor's blood group
 * @param {string} recipientBloodGroup - Recipient's blood group
 * @returns {boolean} - True if compatible
 */
const isCompatible = (donorBloodGroup, recipientBloodGroup) => {
  if (!donorBloodGroup || !recipientBloodGroup) {
    return false;
  }

  const compatibleGroups = compatibilityMap[donorBloodGroup];
  return compatibleGroups ? compatibleGroups.includes(recipientBloodGroup) : false;
};

/**
 * Get all compatible blood groups for a given recipient blood group
 * @param {string} recipientBloodGroup - Recipient's blood group
 * @returns {array} - Array of compatible donor blood groups
 */
const getCompatibleDonors = (recipientBloodGroup) => {
  const compatibleDonors = [];
  
  for (const [donorGroup, recipients] of Object.entries(compatibilityMap)) {
    if (recipients.includes(recipientBloodGroup)) {
      compatibleDonors.push(donorGroup);
    }
  }
  
  return compatibleDonors;
};

module.exports = {
  isCompatible,
  getCompatibleDonors,
  compatibilityMap
};

